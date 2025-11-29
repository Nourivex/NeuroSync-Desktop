import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Settings } from '../types';

interface SettingsState extends Settings {
  setModel: (model: string) => void;
  setSystemPrompt: (prompt: string) => void;
  setOllamaBaseUrl: (url: string) => void;
}

const DEFAULT_SYSTEM_PROMPT = `You are NeuroSync AI, a helpful, intelligent, and friendly assistant. You provide clear, accurate, and thoughtful responses. When presenting code, you use proper syntax highlighting and explain complex concepts in an accessible way.`;

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      model: 'llama3.2',
      systemPrompt: DEFAULT_SYSTEM_PROMPT,
      ollamaBaseUrl: 'http://localhost:11434',

      setModel: (model) => set({ model }),
      setSystemPrompt: (systemPrompt) => set({ systemPrompt }),
      setOllamaBaseUrl: (ollamaBaseUrl) => set({ ollamaBaseUrl }),
    }),
    {
      name: 'neurosync-settings',
    }
  )
);
