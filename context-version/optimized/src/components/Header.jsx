import React, { useContext } from 'react';
import { CartContext } from '../contexts/CartContext';
import { UIContext } from '../contexts/UIContext';
import { useRenderCount } from '../hooks/useRenderCount';

export function Header() {
  const { state: cartState, dispatch: cartDispatch } = useContext(CartContext);
  const { state: uiState, dispatch: uiDispatch } = useContext(UIContext);
  const renderCount = useRenderCount('Header');

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 30,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: '1rem',
      flexWrap: 'wrap',
      padding: '1rem 1.5rem',
      borderBottom: uiState.theme === 'dark' ? '1px solid rgba(148, 163, 184, 0.18)' : '1px solid rgba(148, 163, 184, 0.25)',
      backgroundColor: uiState.theme === 'dark' ? 'rgba(17, 24, 39, 0.92)' : 'rgba(255, 255, 255, 0.88)',
      backdropFilter: 'blur(18px)',
      boxShadow: '0 8px 30px rgba(15, 23, 42, 0.08)',
      color: uiState.theme === 'dark' ? '#f8fafc' : '#0f172a'
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
        <h1 style={{ fontSize: '1.55rem', letterSpacing: '-0.03em' }}>🛒 Shopping Cart</h1>
        <small style={{ opacity: 0.75, fontWeight: 600 }}>Context API (Optimized)</small>
      </div>

      <div style={{ display: 'flex', gap: '0.9rem', alignItems: 'center', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
          <span style={{ fontWeight: 600 }}>Cart Items: {cartState.items.length}</span>
          {renderCount && <small data-testid="render-count" style={{ marginTop: 0 }}>Renders: {renderCount}</small>}
        </div>

        <button
          onClick={() => cartDispatch({ type: 'TOGGLE_CART' })}
          style={{
            padding: '0.8rem 1.1rem',
            minWidth: '132px',
            background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
            color: 'white',
            border: 'none',
            borderRadius: '14px',
            cursor: 'pointer',
            fontWeight: 700,
            boxShadow: '0 10px 20px rgba(37, 99, 235, 0.28)'
          }}
        >
          🛒 Cart ({cartState.items.length})
        </button>

        <button
          onClick={() => {
            const newTheme = uiState.theme === 'light' ? 'dark' : 'light';
            uiDispatch({ type: 'SET_THEME', payload: newTheme });
          }}
          style={{
            padding: '0.8rem 1.1rem',
            minWidth: '126px',
            background: uiState.theme === 'dark' ? 'linear-gradient(135deg, #f59e0b, #d97706)' : 'linear-gradient(135deg, #64748b, #475569)',
            color: 'white',
            border: 'none',
            borderRadius: '14px',
            cursor: 'pointer',
            fontWeight: 700,
            boxShadow: '0 10px 20px rgba(71, 85, 105, 0.22)'
          }}
        >
          {uiState.theme === 'light' ? '🌙' : '☀️'} Theme
        </button>
      </div>
    </header>
  );
}
