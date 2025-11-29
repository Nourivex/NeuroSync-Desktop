import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { useState } from 'react';
import { CopyIcon, CheckIcon } from '../atoms';

interface MarkdownRendererProps {
  content: string;
}

interface CodeBlockProps {
  language: string;
  code: string;
}

const CodeBlock = ({ language, code }: CodeBlockProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group my-3">
      <div className="flex items-center justify-between bg-slate-800 rounded-t-lg px-4 py-2 border-b border-slate-700">
        <span className="text-xs text-cyan-400 font-mono">{language || 'code'}</span>
        <button
          onClick={handleCopy}
          className="text-slate-400 hover:text-cyan-400 transition-colors p-1"
          title="Copy code"
        >
          {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
        </button>
      </div>
      <SyntaxHighlighter
        style={oneDark}
        language={language || 'text'}
        PreTag="div"
        customStyle={{
          margin: 0,
          borderTopLeftRadius: 0,
          borderTopRightRadius: 0,
          borderBottomLeftRadius: '0.5rem',
          borderBottomRightRadius: '0.5rem',
          background: '#1e293b',
        }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
};

export const MarkdownRenderer = ({ content }: MarkdownRendererProps) => {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        code({ className, children, ...props }) {
          const match = /language-(\w+)/.exec(className || '');
          const code = String(children).replace(/\n$/, '');
          
          // Check if this is inline code (no language and short content)
          const isInline = !match && !code.includes('\n');
          
          if (isInline) {
            return (
              <code
                className="bg-slate-800 text-cyan-400 px-1.5 py-0.5 rounded text-sm font-mono"
                {...props}
              >
                {children}
              </code>
            );
          }
          
          return <CodeBlock language={match?.[1] || ''} code={code} />;
        },
        p: ({ children }) => (
          <p className="mb-3 last:mb-0 leading-relaxed">{children}</p>
        ),
        h1: ({ children }) => (
          <h1 className="text-2xl font-bold text-cyan-400 mb-4 mt-6 first:mt-0">{children}</h1>
        ),
        h2: ({ children }) => (
          <h2 className="text-xl font-bold text-cyan-400 mb-3 mt-5 first:mt-0">{children}</h2>
        ),
        h3: ({ children }) => (
          <h3 className="text-lg font-bold text-cyan-400 mb-2 mt-4 first:mt-0">{children}</h3>
        ),
        ul: ({ children }) => (
          <ul className="list-disc list-inside mb-3 space-y-1 ml-2">{children}</ul>
        ),
        ol: ({ children }) => (
          <ol className="list-decimal list-inside mb-3 space-y-1 ml-2">{children}</ol>
        ),
        li: ({ children }) => (
          <li className="text-slate-200">{children}</li>
        ),
        blockquote: ({ children }) => (
          <blockquote className="border-l-4 border-cyan-500 pl-4 italic text-slate-400 my-3">
            {children}
          </blockquote>
        ),
        a: ({ children, href }) => (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-cyan-400 hover:text-cyan-300 underline underline-offset-2"
          >
            {children}
          </a>
        ),
        strong: ({ children }) => (
          <strong className="font-semibold text-slate-100">{children}</strong>
        ),
        em: ({ children }) => (
          <em className="italic text-slate-300">{children}</em>
        ),
        hr: () => <hr className="border-slate-700 my-4" />,
        table: ({ children }) => (
          <div className="overflow-x-auto my-3">
            <table className="min-w-full border border-slate-700 rounded-lg overflow-hidden">
              {children}
            </table>
          </div>
        ),
        th: ({ children }) => (
          <th className="bg-slate-800 px-4 py-2 text-left text-cyan-400 font-semibold border-b border-slate-700">
            {children}
          </th>
        ),
        td: ({ children }) => (
          <td className="px-4 py-2 border-b border-slate-700">{children}</td>
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  );
};
