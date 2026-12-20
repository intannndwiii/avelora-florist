'use client';

import { Lock, MessageCircle } from 'lucide-react';
import ChatThreadView from '../chat/ChatThreadView';

export default function CustomerChatPage({
  currentUser,
  cartItems = [],
  onOpenAuth,
  onBackStudio,
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-20 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#1E3A8A]">
            Layanan Konsultasi Pelanggan
          </p>
          <h1 className="font-display text-2xl font-bold text-[#15284B] sm:text-3xl">
            Chat Studio AVELORA
          </h1>
        </div>
        {onBackStudio && (
          <button
            type="button"
            onClick={onBackStudio}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-[#1E3A8A] shadow-2xs transition hover:bg-[#1E3A8A] hover:text-white"
          >
            ← Kembali ke Studio
          </button>
        )}
      </div>

      {!currentUser ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EFF6FF] text-[#1E3A8A]">
            <Lock className="h-5 w-5" />
          </div>
          <h2 className="mt-4 font-display text-lg font-bold text-[#15284B]">
            Masuk untuk Membuka Chat Studio
          </h2>
          <p className="mt-1 max-w-md text-xs text-slate-500">
            Silakan login dengan akun pelanggan Anda agar riwayat konsultasi buket dan pesanan tetap tersimpan aman.
          </p>
          <button
            type="button"
            onClick={() => onOpenAuth?.('login')}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1E3A8A] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#15284B]"
          >
            <MessageCircle className="h-4 w-4" />
            Masuk / Daftar Sekarang
          </button>
        </div>
      ) : (
        <ChatThreadView
          mode="customer"
          currentUser={currentUser}
          cartItems={cartItems}
        />
      )}
    </section>
  );
}
