import type { Message } from '../../types';
import { UserIcon, BotIcon } from '../atoms';
import { MarkdownRenderer } from './MarkdownRenderer';

interface ChatMessageProps {
  message: Message;
  isStreaming?: boolean;
}

export const ChatMessage = ({ message, isStreaming }: ChatMessageProps) => {
  const isUser = message.role === 'user';

  return (
    <div
      className={`flex gap-4 p-4 ${
        isUser ? 'bg-slate-900/30' : 'bg-slate-800/20'
      }`}
    >
      <div
        className={`shrink-0 w-8 h-8 rounded-lg flex items-center justify-center ${
          isUser
            ? 'bg-slate-700 text-slate-300'
            : 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
        }`}
      >
        {isUser ? <UserIcon size={18} /> : <BotIcon size={18} />}
      </div>
      <div className="flex-1 overflow-hidden">
        <div className="text-xs text-slate-500 mb-1">
          {isUser ? 'You' : 'NeuroSync AI'}
        </div>
        <div className="text-slate-200 prose prose-invert max-w-none">
          <MarkdownRenderer content={message.content} />
          {isStreaming && (
            <span className="inline-block w-2 h-4 bg-cyan-400 ml-1 animate-pulse" />
          )}
        </div>
      </div>
    </div>
  );
};
