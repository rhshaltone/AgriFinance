import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, ArrowLeft, User, Search } from 'lucide-react';
import chatService from '../services/chatService';

const Messages = () => {
  const navigate = useNavigate();
  const [convos, setConvos] = useState([]);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    (async () => {
      const list = await chatService.listConversations();
      setConvos(list);
    })();
  }, []);

  const filtered = convos.filter(c =>
    c.withName?.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="p-2 hover:bg-gray-100 rounded-lg">
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <div className="bg-green-600 p-2 rounded-lg">
            <MessageSquare className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">Messages</h1>
            <p className="text-xs text-gray-600">Your conversations</p>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-white rounded-xl shadow-sm p-4">
          <div className="relative mb-4">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Search by name..."
              className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>

          <div className="divide-y">
            {filtered.length === 0 && (
              <div className="text-center text-gray-500 text-sm py-8">No conversations yet.</div>
            )}
            {filtered.map((c) => (
              <button
                key={c.id}
                onClick={() => navigate(`/chat?with=${encodeURIComponent(c.withName)}&role=${encodeURIComponent(c.role || 'user')}`)}
                className="w-full text-left p-3 hover:bg-gray-50 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                  <User className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-gray-900 truncate">{c.withName}</div>
                  <div className="text-xs text-gray-600 truncate">{c.role || 'user'}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Messages;
