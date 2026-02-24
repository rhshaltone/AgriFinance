import apiClient from './api';

const LOCAL_KEY_PREFIX = 'chat:';

const chatService = {
  async listConversations() {
    try {
      const res = await apiClient.get('/chat/conversations');
      return res?.conversations || [];
    } catch (_) {
      // Fallback: derive from localStorage keys
      const convos = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i) || '';
        if (key.startsWith(LOCAL_KEY_PREFIX)) {
          const parts = key.split(':'); // chat:role:withName
          const role = parts[1] || 'user';
          const withName = parts.slice(2).join(':') || 'User';
          convos.push({ id: key, withName, role, lastMessageAt: 0 });
        }
      }
      return convos;
    }
  },

  async ensureConversation(withName, role) {
    try {
      const res = await apiClient.post('/chat/conversations', { withName, role });
      return res?.conversation?.id;
    } catch (_) {
      return `${LOCAL_KEY_PREFIX}${role}:${withName}`;
    }
  },

  async getMessages(conversationId, { withName, role } = {}) {
    try {
      const res = await apiClient.get(`/chat/conversations/${encodeURIComponent(conversationId)}/messages`);
      return res?.messages || [];
    } catch (_) {
      const key = conversationId || `${LOCAL_KEY_PREFIX}${role}:${withName}`;
      try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; }
    }
  },

  async sendMessage(conversationId, message, meta = {}) {
    try {
      const res = await apiClient.post(`/chat/conversations/${encodeURIComponent(conversationId)}/messages`, { text: message, ...meta });
      return res?.message;
    } catch (_) {
      // Fallback to localStorage append
      const key = conversationId || `${LOCAL_KEY_PREFIX}${meta.role}:${meta.withName}`;
      const existing = (() => { try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; } })();
      const msg = { id: Date.now(), from: 'me', text: message, time: new Date().toLocaleTimeString() };
      localStorage.setItem(key, JSON.stringify([...existing, msg]));
      return msg;
    }
  },
};

export default chatService;
