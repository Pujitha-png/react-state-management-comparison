import { useRef, useEffect } from 'react';

export function useRenderCount(componentName) {
  const renderCount = useRef(0);

  useEffect(() => {
    renderCount.current += 1;
  });

  if (import.meta.env.MODE === 'development') {
    return renderCount.current;
  }
  return null;
}
