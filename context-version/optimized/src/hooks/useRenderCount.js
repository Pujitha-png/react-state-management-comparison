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

export const mockProducts = [
  { id: '1', name: 'Laptop', price: 999.99, image: '💻' },
  { id: '2', name: 'Phone', price: 699.99, image: '📱' },
  { id: '3', name: 'Tablet', price: 399.99, image: '📱' },
  { id: '4', name: 'Headphones', price: 199.99, image: '🎧' },
  { id: '5', name: 'Watch', price: 299.99, image: '⌚' },
  { id: '6', name: 'Camera', price: 1299.99, image: '📷' }
];
