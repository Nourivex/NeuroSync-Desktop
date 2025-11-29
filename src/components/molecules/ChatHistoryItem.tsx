import type { Chat } from '../../types';
import { ChatIcon, TrashIcon } from '../atoms';

interface ChatHistoryItemProps {
  chat: Chat;
  isActive: boolean;
  onClick: () => void;
  onDelete: () => void;
}

export const ChatHistoryItem = ({
  chat,
  isActive,
  onClick,
  onDelete,
}: ChatHistoryItemProps) => {
  return (
    <div
      className={`
        group flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer
        transition-all duration-200
        ${
          isActive
            ? 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-400'
            : 'hover:bg-slate-800/50 text-slate-400 hover:text-slate-200'
        }
      `}
      onClick={onClick}
    >
      <ChatIcon size={16} className="shrink-0" />
      <span className="flex-1 truncate text-sm">{chat.title}</span>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 transition-all duration-200"
      >
        <TrashIcon size={14} />
      </button>
    </div>
  );
};
