import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useSettingsStore } from '../stores';
import { ollamaService } from '../services';
import { Button, Select, TextArea, ChevronLeftIcon } from '../components/atoms';
import type { OllamaModel } from '../types';

export const SettingsPage = () => {
  const { model, systemPrompt, ollamaBaseUrl, setModel, setSystemPrompt, setOllamaBaseUrl } =
    useSettingsStore();
  const [models, setModels] = useState<OllamaModel[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [localUrl, setLocalUrl] = useState(ollamaBaseUrl);
  const [localPrompt, setLocalPrompt] = useState(systemPrompt);

  useEffect(() => {
    const fetchModels = async () => {
      setIsLoading(true);
      ollamaService.setBaseUrl(ollamaBaseUrl);
      const fetchedModels = await ollamaService.getModels();
      setModels(fetchedModels);
      setIsLoading(false);
    };
    fetchModels();
  }, [ollamaBaseUrl]);

  const handleSaveUrl = () => {
    setOllamaBaseUrl(localUrl);
  };

  const handleSavePrompt = () => {
    setSystemPrompt(localPrompt);
  };

  const modelOptions = models.map((m) => ({
    value: m.name,
    label: m.name,
  }));

  return (
    <div className="min-h-screen bg-slate-950 p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link to="/">
            <Button variant="ghost" size="sm">
              <ChevronLeftIcon size={18} />
              Back
            </Button>
          </Link>
          <h1 className="text-2xl font-bold text-slate-100">Settings</h1>
        </div>

        {/* Settings Sections */}
        <div className="space-y-8">
          {/* Ollama Connection */}
          <section className="glass rounded-xl p-6">
            <h2 className="text-lg font-semibold text-cyan-400 mb-4">Ollama Connection</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">
                  Ollama Base URL
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={localUrl}
                    onChange={(e) => setLocalUrl(e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-lg bg-slate-800/50 border border-slate-700 text-slate-200 focus:outline-none focus:border-cyan-500"
                    placeholder="http://localhost:11434"
                  />
                  <Button onClick={handleSaveUrl} variant="secondary">
                    Save
                  </Button>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  The URL where Ollama is running. Default is http://localhost:11434
                </p>
              </div>
            </div>
          </section>

          {/* Model Selection */}
          <section className="glass rounded-xl p-6">
            <h2 className="text-lg font-semibold text-cyan-400 mb-4">Model Selection</h2>
            {isLoading ? (
              <div className="text-slate-400">Loading models...</div>
            ) : models.length === 0 ? (
              <div className="text-slate-400">
                <p className="mb-2">No models found. Make sure Ollama is running.</p>
                <p className="text-sm text-slate-500">
                  Run <code className="bg-slate-800 px-1 rounded">ollama pull llama3.2</code> to
                  download a model.
                </p>
              </div>
            ) : (
              <Select
                label="Active Model"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                options={modelOptions}
              />
            )}
          </section>

          {/* System Prompt */}
          <section className="glass rounded-xl p-6">
            <h2 className="text-lg font-semibold text-cyan-400 mb-4">System Prompt</h2>
            <div className="space-y-4">
              <TextArea
                label="Custom System Prompt"
                value={localPrompt}
                onChange={(e) => setLocalPrompt(e.target.value)}
                rows={6}
                placeholder="Enter a system prompt to customize AI behavior..."
              />
              <div className="flex justify-end">
                <Button onClick={handleSavePrompt} variant="secondary">
                  Save Prompt
                </Button>
              </div>
              <p className="text-xs text-slate-500">
                The system prompt defines the AI's personality and behavior. Changes will apply to
                new conversations.
              </p>
            </div>
          </section>

          {/* About */}
          <section className="glass rounded-xl p-6">
            <h2 className="text-lg font-semibold text-cyan-400 mb-4">About</h2>
            <div className="space-y-2 text-slate-400 text-sm">
              <p>
                <strong className="text-slate-200">NeuroSync Desktop</strong> - A premium local LLM
                chat interface
              </p>
              <p>Built with React, TypeScript, Tailwind CSS, and Zustand</p>
              <p>Powered by Ollama for local AI inference</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
