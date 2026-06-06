import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { useRenderCount } from '../hooks/useRenderCount';

export function ProductCard({ product }) {
  const dispatch = useDispatch();
  const theme = useSelector(state => state.ui.theme);
  const [showConfirm, setShowConfirm] = useState(false);
  const renderCount = useRenderCount('ProductCard');

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    setShowConfirm(true);
    setTimeout(() => setShowConfirm(false), 1000);
  };

  return (
    <div style={{
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: '1rem',
      padding: '1.25rem',
      borderRadius: '20px',
      textAlign: 'left',
      background: theme === 'dark' ? 'linear-gradient(180deg, rgba(30, 41, 59, 0.98), rgba(15, 23, 42, 0.98))' : 'linear-gradient(180deg, #ffffff, #f8fbff)',
      border: theme === 'dark' ? '1px solid rgba(148, 163, 184, 0.18)' : '1px solid rgba(148, 163, 184, 0.24)',
      boxShadow: '0 12px 30px rgba(15, 23, 42, 0.08)',
      color: theme === 'dark' ? '#f8fafc' : '#0f172a'
    }}>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', height: '88px', borderRadius: '18px', background: theme === 'dark' ? 'rgba(148, 163, 184, 0.12)' : 'rgba(59, 130, 246, 0.08)', fontSize: '3rem' }}>{product.image}</div>
      <div>
        <h3 style={{ fontSize: '1.1rem', letterSpacing: '-0.02em' }}>{product.name}</h3>
        <p style={{ marginTop: '0.35rem', fontSize: '1.5rem', fontWeight: 800, color: theme === 'dark' ? '#86efac' : '#16a34a' }}>${product.price}</p>
      </div>
      <button
        onClick={handleAddToCart}
        style={{
          padding: '0.9rem 1rem',
          background: showConfirm ? 'linear-gradient(135deg, #16a34a, #15803d)' : 'linear-gradient(135deg, #2563eb, #1d4ed8)',
          color: 'white',
          border: 'none',
          borderRadius: '14px',
          cursor: 'pointer',
          width: '100%',
          fontWeight: 700,
          boxShadow: '0 10px 18px rgba(37, 99, 235, 0.24)'
        }}
      >
        {showConfirm ? '✓ Added!' : 'Add to Cart'}
      </button>
      {renderCount && <small data-testid="render-count" style={{ marginTop: 0 }}>Renders: {renderCount}</small>}
    </div>
  );
}
