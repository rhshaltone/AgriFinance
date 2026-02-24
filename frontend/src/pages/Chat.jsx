import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Send, ArrowLeft, MessageCircle } from 'lucide-react';
import chatService from '../services/chatService';

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

const Chat = () => {
  const navigate = useNavigate();
  const q = useQuery();
  const withName = q.get('with') || 'User';
  const role = q.get('role') || 'buyer';
  const [conversationId, setConversationId] = useState('');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const endRef = useRef(null);

  // ensure conversation and load messages
  useEffect(() => {
    (async () => {
      const cid = await chatService.ensureConversation(withName, role);
      setConversationId(cid);
      const msgs = await chatService.getMessages(cid, { withName, role });
      setMessages(msgs);
    })();
  }, [withName, role]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!message.trim()) return;
    const text = message.trim();
    setMessage('');
    // optimistic update
    const optimistic = { id: Date.now(), from: 'me', text, time: new Date().toLocaleTimeString() };
    setMessages((prev) => [...prev, optimistic]);
    try {
      const saved = await chatService.sendMessage(conversationId, text, { withName, role });
      // Optionally replace optimistic with saved (ids may differ)
    } catch (_) {
      // already handled by service fallback
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-lg">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div className="bg-green-600 p-2 rounded-lg">
            <MessageCircle className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Chat with {withName}</h1>
            <p className="text-xs text-gray-600">Direct messaging between buyer and seller</p>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-xl shadow-sm h-[70vh] flex flex-col">
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.length === 0 && (
              <div className="text-center text-gray-500 text-sm mt-10">
                Start the conversation with {withName}.
              </div>
            )}
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] rounded-2xl px-4 py-2 text-sm ${m.from === 'me' ? 'bg-green-600 text-white' : 'bg-gray-100 text-gray-900'}`}>
                  <div>{m.text}</div>
                  <div className={`text-[10px] mt-1 ${m.from === 'me' ? 'text-green-100' : 'text-gray-500'}`}>{m.time}</div>
                </div>
              </div>
            ))}
            <div ref={endRef} />
          </div>

          <div className="border-t p-3 flex items-center gap-2">
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') sendMessage(); }}
              placeholder={`Message ${withName}...`}
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
            <button onClick={sendMessage} className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition flex items-center gap-2">
              <Send className="w-4 h-4" />
              Send
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Chat;
