import { useEffect, useRef, useCallback } from 'react';

export const useScrollToBottom = <T extends HTMLElement>() => {
  const ref = useRef<T>(null);

  const scrollToBottom = useCallback(() => {
    ref.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return { ref, scrollToBottom };
};

export const useAutoResizeTextarea = () => {
  const ref = useRef<HTMLTextAreaElement>(null);

  const resize = useCallback(() => {
    const textarea = ref.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
    }
  }, []);

  useEffect(() => {
    resize();
  }, [resize]);

  return { ref, resize };
};
