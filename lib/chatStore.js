import { supabase } from './supabase';

const CHAT_STORAGE_KEY = 'avelora_chat_threads_v1';
export const CHAT_UPDATED_EVENT = 'avelora_chat_updated';

function emitChatUpdate() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(CHAT_UPDATED_EVENT));
  }
}

export async function syncChatThreadsFromSupabase() {
  if (!supabase) return loadChatThreads();
  try {
    const { data: threads, error } = await supabase
      .from('chat_threads')
      .select('*, chat_messages(*)')
      .order('last_message_at', { ascending: false });

    if (error || !Array.isArray(threads)) return loadChatThreads();

    const normalized = threads.map((t) => ({
      id: t.id,
      customerEmail: t.customer_id,
      customerName: t.customer_name,
      status: t.status || 'open',
      unreadByStaff: t.unread_count || 0,
      unreadByCustomer: 0,
      updatedAt: t.last_message_at || t.created_at,
      messages: (t.chat_messages || [])
        .sort((a, b) => new Date(a.created_at) - new Date(b.created_at))
        .map((m) => ({
          id: m.id,
          senderRole: m.sender_role,
          senderName: m.sender_name,
          text: m.body,
          createdAt: m.created_at,
        })),
    }));

    saveChatThreads(normalized);
    return normalized;
  } catch {
    return loadChatThreads();
  }
}

export function loadChatThreads() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(CHAT_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveChatThreads(threads) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(threads));
    emitChatUpdate();
  } catch {
    // Ignore storage quota errors
  }
}

export function getOrCreateCustomerThread(user) {
  if (!user?.email) return null;
  const threads = loadChatThreads();
  const existing = threads.find((t) => t.customerEmail === user.email);
  if (existing) return existing;

  const newThread = {
    id: `chat-${Date.now()}`,
    customerEmail: user.email,
    customerName: user.name || user.email.split('@')[0],
    status: 'open',
    unreadByStaff: 0,
    unreadByCustomer: 0,
    updatedAt: new Date().toISOString(),
    messages: [
      {
        id: `msg-${Date.now()}`,
        senderRole: 'staff',
        senderName: 'Admin Avelora',
        text: 'Halo! Selamat datang di AVELORA Florist & Gift Studio Semarang. Ada yang bisa kami bantu?',
        createdAt: new Date().toISOString(),
      },
    ],
  };

  saveChatThreads([newThread, ...threads]);
  return newThread;
}

export async function sendChatMessage({ threadId, senderRole, senderName, text }) {
  const cleanText = String(text || '').trim();
  if (!cleanText || !threadId) return null;

  const newMsg = {
    id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    senderRole,
    senderName: senderName || (senderRole === 'staff' ? 'Admin Avelora' : 'Pelanggan'),
    text: cleanText,
    createdAt: new Date().toISOString(),
  };

  const threads = loadChatThreads();
  const updated = threads.map((t) => {
    if (t.id !== threadId) return t;
    return {
      ...t,
      status: 'open',
      unreadByStaff: senderRole === 'customer' ? (t.unreadByStaff || 0) + 1 : 0,
      unreadByCustomer: senderRole === 'staff' ? (t.unreadByCustomer || 0) + 1 : 0,
      updatedAt: newMsg.createdAt,
      messages: [...(t.messages || []), newMsg],
    };
  });

  saveChatThreads(updated);

  if (supabase) {
    try {
      await supabase.from('chat_messages').insert({
        thread_id: threadId,
        sender_role: senderRole,
        sender_name: newMsg.senderName,
        text: cleanText,
        created_at: newMsg.createdAt,
      });
    } catch {
      // Fallback to localStorage already saved
    }
  }

  return newMsg;
}

export function markThreadRead(threadId, role) {
  const threads = loadChatThreads();
  const updated = threads.map((t) => {
    if (t.id !== threadId) return t;
    return {
      ...t,
      unreadByStaff: role === 'staff' ? 0 : t.unreadByStaff,
      unreadByCustomer: role === 'customer' ? 0 : t.unreadByCustomer,
    };
  });
  saveChatThreads(updated);
}

export function toggleThreadStatus(threadId) {
  const threads = loadChatThreads();
  const updated = threads.map((t) => {
    if (t.id !== threadId) return t;
    return {
      ...t,
      status: t.status === 'resolved' ? 'open' : 'resolved',
    };
  });
  saveChatThreads(updated);
}
