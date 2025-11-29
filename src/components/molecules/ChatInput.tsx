import { useState, useRef } from 'react';
import type { KeyboardEvent } from 'react';
import { Button, SendIcon, LoaderIcon } from '../atoms';

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
  isStreaming?: boolean;
}

export const ChatInput = ({ onSend, disabled, isStreaming }: ChatInputProps) => {
  const [message, setMessage] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (message.trim() && !disabled && !isStreaming) {
      onSend(message.trim());
      setMessage('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
    }
  };

  return (
    <div className="glass rounded-xl p-3">
      <div className="flex items-end gap-3">
        <textarea
          ref={textareaRef}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          onInput={handleInput}
          placeholder="Type your message..."
          disabled={disabled || isStreaming}
          rows={1}
          className="flex-1 bg-transparent border-none outline-none resize-none text-slate-200 placeholder-slate-500 py-2 px-1 max-h-[200px]"
        />
        <Button
          onClick={handleSend}
          disabled={!message.trim() || disabled || isStreaming}
          size="md"
          className="shrink-0"
        >
          {isStreaming ? (
            <LoaderIcon size={18} />
          ) : (
            <SendIcon size={18} />
          )}
        </Button>
      </div>
    </div>
  );
};
