import { Link, useLocation } from 'react-router-dom';
import { useChatStore, useUIStore } from '../../stores';
import { Button, PlusIcon, SettingsIcon, ChevronLeftIcon } from '../atoms';
import { ChatHistoryItem } from '../molecules';

export const Sidebar = () => {
  const location = useLocation();
  const { chats, currentChatId, createChat, deleteChat, setCurrentChat } = useChatStore();
  const { sidebarOpen, toggleSidebar } = useUIStore();

  const handleNewChat = () => {
    createChat();
  };

  if (!sidebarOpen) {
    return (
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 p-2 rounded-lg bg-slate-800/80 backdrop-blur border border-slate-700 hover:border-cyan-500/50 transition-all duration-200"
      >
        <ChevronLeftIcon size={20} className="rotate-180 text-slate-400" />
      </button>
    );
  }

  return (
    <aside className="w-72 h-screen flex flex-col glass border-r border-slate-700/50">
      {/* Header */}
      <div className="p-4 border-b border-slate-700/50">
        <div className="flex items-center justify-between mb-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-cyan-600 flex items-center justify-center">
              <span className="text-slate-950 font-bold text-sm">N</span>
            </div>
            <span className="font-bold text-lg text-slate-100 tracking-tight">
              Neuro<span className="text-cyan-400">Sync</span>
            </span>
          </Link>
          <button
            onClick={toggleSidebar}
            className="p-1.5 rounded-lg hover:bg-slate-800/50 text-slate-400 hover:text-slate-200 transition-all duration-200"
          >
            <ChevronLeftIcon size={18} />
          </button>
        </div>
        <Button onClick={handleNewChat} className="w-full" size="md">
          <PlusIcon size={18} />
          New Chat
        </Button>
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto p-3 space-y-1">
        {chats.length === 0 ? (
          <div className="text-center text-slate-500 text-sm py-8">
            No conversations yet.<br />Start a new chat!
          </div>
        ) : (
          chats.map((chat) => (
            <ChatHistoryItem
              key={chat.id}
              chat={chat}
              isActive={chat.id === currentChatId && location.pathname === '/'}
              onClick={() => setCurrentChat(chat.id)}
              onDelete={() => deleteChat(chat.id)}
            />
          ))
        )}
      </div>

      {/* Footer */}
      <div className="p-3 border-t border-slate-700/50">
        <Link to="/settings">
          <Button variant="ghost" className="w-full justify-start">
            <SettingsIcon size={18} />
            Settings
          </Button>
        </Link>
      </div>
    </aside>
  );
};
