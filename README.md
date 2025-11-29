# NeuroSync-Desktop

A futuristic, private desktop interface for local LLMs via Ollama. Built with Vite, React, TypeScript, & Tailwind.

![NeuroSync Desktop](https://img.shields.io/badge/NeuroSync-Desktop-cyan?style=for-the-badge)

## Features

- 🚀 **Streaming Chat Responses** - Real-time streaming from Ollama API
- 🎨 **Cyberpunk Dark Theme** - Slate-950 background with Cyan-400 neon accents and glassmorphism
- 💬 **Chat History** - Sidebar with persistent chat history
- ⚙️ **Settings** - Model selector and customizable system prompts
- 📝 **Markdown Support** - Full markdown rendering with syntax-highlighted code blocks
- 🔒 **Private & Local** - All data stays on your machine

## Tech Stack

- **Vite** - Next generation frontend tooling
- **React 19** - UI library
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS 4** - Utility-first CSS framework
- **Zustand** - State management
- **React Router** - Client-side routing
- **React Markdown** - Markdown rendering
- **React Syntax Highlighter** - Code syntax highlighting

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [Ollama](https://ollama.ai/) running locally

## Installation

```bash
# Clone the repository
git clone https://github.com/Nourivex/NeuroSync-Desktop.git
cd NeuroSync-Desktop

# Install dependencies
npm install

# Start the development server
npm run dev
```

## Usage

1. Make sure Ollama is running locally (`ollama serve`)
2. Pull a model if you haven't already: `ollama pull llama3.2`
3. Open `http://localhost:5173` in your browser
4. Start chatting!

## Project Structure

```
src/
├── components/
│   ├── atoms/       # Basic UI elements (Button, Input, Icons)
│   ├── molecules/   # Composed components (ChatInput, ChatMessage)
│   ├── organisms/   # Complex components (Sidebar, ChatArea)
│   └── templates/   # Page layouts (MainLayout)
├── pages/           # Route pages (ChatPage, SettingsPage)
├── stores/          # Zustand state stores
├── services/        # API services (Ollama)
├── hooks/           # Custom React hooks
├── types/           # TypeScript type definitions
└── utils/           # Utility functions
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Configuration

### Ollama Settings

Configure your Ollama connection in the Settings page:

- **Base URL**: Default is `http://localhost:11434`
- **Model**: Select from available models
- **System Prompt**: Customize the AI's personality

## License

MIT
