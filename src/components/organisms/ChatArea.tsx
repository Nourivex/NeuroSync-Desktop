import { useEffect, useRef, useCallback } from 'react';
import { useChatStore, useSettingsStore } from '../../stores';
import { ollamaService } from '../../services';
import { ChatInput, ChatMessage } from '../molecules';
import { BotIcon } from '../atoms';
import type { Message } from '../../types';

export const ChatArea = () => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const {
    currentChatId,
    isStreaming,
    createChat,
    addMessage,
    updateMessage,
    updateChatTitle,
    setStreaming,
    getCurrentChat,
  } = useChatStore();
  const { model, systemPrompt, ollamaBaseUrl } = useSettingsStore();

  const currentChat = getCurrentChat();

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [currentChat?.messages, scrollToBottom]);

  useEffect(() => {
    ollamaService.setBaseUrl(ollamaBaseUrl);
  }, [ollamaBaseUrl]);

  const handleSendMessage = async (content: string) => {
    let chatId = currentChatId;

    // Create new chat if none exists
    if (!chatId) {
      chatId = createChat();
    }

    // Add user message
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      timestamp: Date.now(),
    };
    addMessage(chatId, userMessage);

    // Update chat title if it's the first message
    const chat = useChatStore.getState().chats.find((c) => c.id === chatId);
    if (chat && chat.messages.length === 0) {
      const title = content.length > 30 ? content.substring(0, 30) + '...' : content;
      updateChatTitle(chatId, title);
    }

    // Create assistant message placeholder
    const assistantMessage: Message = {
      id: crypto.randomUUID(),
      role: 'assistant',
      content: '',
      timestamp: Date.now(),
    };
    addMessage(chatId, assistantMessage);

    setStreaming(true);

    try {
      const messages = useChatStore
        .getState()
        .chats.find((c) => c.id === chatId)
        ?.messages.filter((m) => m.id !== assistantMessage.id) || [];

      let fullContent = '';
      for await (const chunk of ollamaService.streamChat(model, messages, systemPrompt)) {
        fullContent += chunk;
        updateMessage(chatId, assistantMessage.id, fullContent);
      }
    } catch (error) {
      console.error('Error streaming response:', error);
      const errorMessage =
        error instanceof Error ? error.message : 'Failed to get response from Ollama';
      updateMessage(
        chatId,
        assistantMessage.id,
        `⚠️ Error: ${errorMessage}\n\nMake sure Ollama is running at ${ollamaBaseUrl}`
      );
    } finally {
      setStreaming(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-screen bg-slate-950">
      {/* Chat Messages */}
      <div className="flex-1 overflow-y-auto">
        {!currentChat || currentChat.messages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border border-cyan-500/30 flex items-center justify-center mb-6">
              <BotIcon size={40} className="text-cyan-400" />
            </div>
            <h1 className="text-3xl font-bold mb-2">
              Welcome to <span className="text-cyan-400 neon-text">NeuroSync</span>
            </h1>
            <p className="text-slate-400 max-w-md mb-8">
              Your private AI assistant powered by Ollama. Start a conversation by typing a message below.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-w-2xl">
              {[
                'Explain quantum computing in simple terms',
                'Write a Python function to sort a list',
                'What are the benefits of TypeScript?',
                'Help me debug my React code',
              ].map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(suggestion)}
                  className="text-left p-4 rounded-xl glass hover:border-cyan-500/50 transition-all duration-200 text-sm text-slate-300 hover:text-cyan-400"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="divide-y divide-slate-800/50">
            {currentChat.messages.map((message, index) => (
              <ChatMessage
                key={message.id}
                message={message}
                isStreaming={
                  isStreaming &&
                  message.role === 'assistant' &&
                  index === currentChat.messages.length - 1
                }
              />
            ))}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-slate-800/50">
        <div className="max-w-4xl mx-auto">
          <ChatInput onSend={handleSendMessage} isStreaming={isStreaming} />
          <p className="text-xs text-slate-500 text-center mt-2">
            NeuroSync uses {model} via Ollama. Responses may not always be accurate.
          </p>
        </div>
      </div>
    </div>
  );
};
