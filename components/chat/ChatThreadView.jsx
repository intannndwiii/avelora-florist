'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, MessageCircle, Search, Send, ShoppingBag, Sparkles } from 'lucide-react';
import {
  CHAT_UPDATED_EVENT,
  getOrCreateCustomerThread,
  loadChatThreads,
  markThreadRead,
  sendChatMessage,
  syncChatThreadsFromSupabase,
  toggleThreadStatus,
} from '../../lib/chatStore';
import { formatIDR } from '../../lib/formatters';

const CUSTOMER_QUICK_REPLIES = [
  'Stok buket bunga segar ready?',
  'Ongkir ke Jl. Sultan Agung Semarang?',
  'Konfirmasi detail custom buket',
];

const STAFF_QUICK_REPLIES = [
  'Stok buket hari ini ready kak!',
  'Area Sultan Agung & Semarang bisa GoSend Instant.',
  'Pesanan dicatat, silakan lanjutkan ke kasir ya kak.',
];

function formatShortTime(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

export default function ChatThreadView({
  mode = 'customer',
  currentUser = null,
  cartItems = [],
}) {
  const [threads, setThreads] = useState([]);
  const [selectedThreadId, setSelectedThreadId] = useState(null);
  const [filter, setFilter] = useState('all'); // all | unread | resolved
  const [searchQuery, setSearchQuery] = useState('');
  const [draft, setDraft] = useState('');
  const bottomRef = useRef(null);

  const syncThreads = () => {
    const all = loadChatThreads();
    if (mode === 'customer' && currentUser?.email) {
      const mine = all.filter((t) => t.customerEmail === currentUser.email);
      if (mine.length === 0) {
        const created = getOrCreateCustomerThread(currentUser);
        setThreads(created ? [created] : []);
        if (created) setSelectedThreadId(created.id);
      } else {
        setThreads(mine);
        setSelectedThreadId((prev) => prev || mine[0].id);
      }
    } else {
      setThreads(all);
    }
  };

  useEffect(() => {
    syncThreads();
    syncChatThreadsFromSupabase();
    window.addEventListener(CHAT_UPDATED_EVENT, syncThreads);
    return () => window.removeEventListener(CHAT_UPDATED_EVENT, syncThreads);
  }, [mode, currentUser?.email]);

  const filteredThreads = useMemo(() => {
    let list = threads;
    if (mode === 'staff') {
      if (filter === 'unread') {
        list = list.filter(
          (t) =>
            (t.unreadByStaff || 0) > 0 ||
            t.messages?.[t.messages.length - 1]?.senderRole === 'customer'
        );
      } else if (filter === 'resolved') {
        list = list.filter((t) => t.status === 'resolved');
      }
    }
    const q = searchQuery.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (t) =>
          (t.customerName || '').toLowerCase().includes(q) ||
          (t.messages?.[t.messages.length - 1]?.text || '').toLowerCase().includes(q)
      );
    }
    return list;
  }, [threads, filter, mode, searchQuery]);

  const activeThread = useMemo(() => {
    if (mode === 'staff' && !selectedThreadId) return null;
    return threads.find((t) => t.id === selectedThreadId) || filteredThreads[0] || null;
  }, [threads, filteredThreads, selectedThreadId, mode]);

  useEffect(() => {
    if (activeThread?.id) {
      markThreadRead(activeThread.id, mode);
    }
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeThread?.id, activeThread?.messages?.length, mode]);

  const handleSend = async (textToSend) => {
    const content = (textToSend ?? draft).trim();
    if (!content || !activeThread) return;
    setDraft('');
    await sendChatMessage({
      threadId: activeThread.id,
      senderRole: mode === 'staff' ? 'staff' : 'customer',
      senderName:
        mode === 'staff'
          ? currentUser?.name || 'Admin Avelora'
          : currentUser?.name || 'Pelanggan',
      text: content,
    });
  };

  const quickReplies = mode === 'staff' ? STAFF_QUICK_REPLIES : CUSTOMER_QUICK_REPLIES;
  const cartTotal = cartItems.reduce((sum, i) => sum + (i.unitPrice || 0) * (i.qty || 1), 0);

  return (
    <div className="grid h-[calc(100vh-190px)] min-h-[460px] max-h-[700px] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-12">
      {/* Kolom Kiri: Sidebar Messenger */}
      <div className="flex min-h-0 flex-col border-b border-slate-200 bg-[#F8FBFF] lg:col-span-4 lg:border-b-0 lg:border-r">
        <div className="shrink-0 border-b border-slate-200 p-3.5">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-sm font-bold text-[#15284B]">
              <MessageCircle className="h-4 w-4 text-[#1E3A8A]" />
              {mode === 'staff' ? 'Inbox Pelanggan' : 'Obrolan Studio'}
            </h2>
            <span className="rounded-full bg-[#DBEAFE] px-2 py-0.5 text-[10px] font-bold text-[#1E3A8A]">
              {filteredThreads.length}
            </span>
          </div>

          {/* Pencarian Thread */}
          <div className="relative mt-2.5">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari percakapan..."
              className="w-full rounded-full border border-slate-200 bg-white py-1.5 pl-8 pr-3 text-xs text-[#15284B] outline-none focus:border-[#1E3A8A]"
            />
          </div>

          {mode === 'staff' && (
            <div className="mt-2.5 flex gap-1">
              {[
                { id: 'all', label: 'Semua' },
                { id: 'unread', label: 'Belum Dibaca' },
                { id: 'resolved', label: 'Selesai' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`flex-1 rounded-full px-2 py-1 text-[10px] font-bold transition ${
                    filter === tab.id
                      ? 'bg-[#1E3A8A] text-white'
                      : 'bg-white text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Daftar Thread Scrollable */}
        <div className="min-h-0 flex-1 divide-y divide-slate-100 overflow-y-auto">
          {filteredThreads.length === 0 ? (
            <p className="p-6 text-center text-xs text-slate-500">
              Belum ada percakapan.
            </p>
          ) : (
            filteredThreads.map((t) => {
              const lastMsg = t.messages?.[t.messages.length - 1];
              const unread = mode === 'staff' ? t.unreadByStaff : t.unreadByCustomer;
              const isActive = activeThread?.id === t.id;
              const displayName = mode === 'staff' ? t.customerName : 'Admin AVELORA Studio';
              const initial = (displayName || 'A').charAt(0).toUpperCase();

              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setSelectedThreadId(t.id)}
                  className={`flex w-full items-center gap-3 p-3 text-left transition ${
                    isActive ? 'bg-[#EFF6FF]' : 'hover:bg-white'
                  }`}
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1E3A8A] text-xs font-bold text-white">
                    {initial}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-bold text-[#15284B]">
                        {displayName}
                      </span>
                      <span className="shrink-0 text-[10px] text-slate-400">
                        {formatShortTime(lastMsg?.createdAt || t.updatedAt)}
                      </span>
                    </div>
                    <div className="mt-0.5 flex items-center justify-between gap-2">
                      <p className="truncate text-[11px] text-slate-500">
                        {lastMsg?.text || 'Mulai percakapan...'}
                      </p>
                      {unread > 0 && (
                        <span className="shrink-0 rounded-full bg-[#2563EB] px-1.5 py-0.2 text-[10px] font-bold text-white">
                          {unread}
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Kolom Kanan: Ruang Obrolan + Composer */}
      <div className="flex min-h-0 flex-col lg:col-span-8">
        {!activeThread ? (
          <div className="flex flex-1 items-center justify-center p-8 text-xs text-slate-500">
            Pilih percakapan di sebelah kiri untuk mulai membalas.
          </div>
        ) : (
          <>
            {/* Header Chat */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-200 px-5 py-3">
              <div>
                <p className="text-sm font-bold text-[#15284B]">
                  {mode === 'staff'
                    ? activeThread.customerName
                    : 'Konsultasi AVELORA Florist Semarang'}
                </p>
                <p className="text-[11px] text-slate-500">
                  Jl. Sultan Agung No. 48, Semarang · 08.00 – 20.00 WIB
                </p>
              </div>

              <div className="flex items-center gap-2">
                {mode === 'customer' && cartItems.length > 0 && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-[#EFF6FF] px-3 py-1 text-[11px] font-semibold text-[#1E3A8A]">
                    <ShoppingBag className="h-3 w-3" />
                    {cartItems.length} item · {formatIDR(cartTotal)}
                  </span>
                )}
                {mode === 'staff' && (
                  <button
                    type="button"
                    onClick={() => toggleThreadStatus(activeThread.id)}
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold transition ${
                      activeThread.status === 'resolved'
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {activeThread.status === 'resolved' ? 'Selesai' : 'Tandai Selesai'}
                  </button>
                )}
              </div>
            </div>

            {/* Area Bubble Pesan Scrollable */}
            <div className="min-h-0 flex-1 space-y-1.5 overflow-y-auto bg-[#FAFCFF] px-5 py-4">
              {(activeThread.messages || []).map((msg, idx, arr) => {
                const isOwn =
                  (mode === 'customer' && msg.senderRole === 'customer') ||
                  (mode === 'staff' && msg.senderRole === 'staff');
                const prevSame = idx > 0 && arr[idx - 1].senderRole === msg.senderRole;
                const nextSame = idx < arr.length - 1 && arr[idx + 1].senderRole === msg.senderRole;

                const radiusClass = isOwn
                  ? `${prevSame ? 'rounded-tr-md' : 'rounded-tr-2xl'} ${nextSame ? 'rounded-br-md' : 'rounded-br-2xl'} rounded-l-2xl`
                  : `${prevSame ? 'rounded-tl-md' : 'rounded-tl-2xl'} ${nextSame ? 'rounded-bl-md' : 'rounded-bl-2xl'} rounded-r-2xl`;

                return (
                  <div
                    key={msg.id}
                    className={`flex ${isOwn ? 'justify-end' : 'justify-start'} ${
                      prevSame ? 'mt-0.5' : 'mt-2.5'
                    }`}
                  >
                    <div
                      className={`max-w-[78%] px-4 py-2 text-xs shadow-2xs ${radiusClass} ${
                        isOwn
                          ? 'bg-[#1E3A8A] text-white'
                          : 'border border-slate-200 bg-white text-[#15284B]'
                      }`}
                    >
                      {!prevSame && (
                        <p className="mb-0.5 text-[10px] font-bold opacity-75">
                          {msg.senderName}
                        </p>
                      )}
                      <p className="leading-relaxed">{msg.text}</p>
                    </div>
                  </div>
                );
              })}
              <div ref={bottomRef} />
            </div>

            {/* Quick Reply Chips (1 baris horizontal ringkas) */}
            <div className="flex shrink-0 items-center gap-1.5 overflow-x-auto border-t border-slate-100 bg-white px-4 py-2">
              {quickReplies.map((qr) => (
                <button
                  key={qr}
                  type="button"
                  onClick={() => handleSend(qr)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#A9C9EA] bg-[#EFF6FF] px-3 py-1 text-[11px] font-semibold text-[#1E3A8A] transition hover:bg-[#1E3A8A] hover:text-white"
                >
                  <Sparkles className="h-3 w-3" />
                  {qr}
                </button>
              ))}
            </div>

            {/* Composer Bawah Bentuk Pill */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex shrink-0 items-center gap-2 border-t border-slate-100 bg-white px-4 py-3"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Tulis pesan untuk studio..."
                className="flex-1 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs text-[#15284B] outline-none focus:border-[#1E3A8A] focus:bg-white"
              />
              <button
                type="submit"
                disabled={!draft.trim()}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#1E3A8A] px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#15284B] disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" />
                Kirim
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
