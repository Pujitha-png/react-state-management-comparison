import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateQuantity, removeFromCart } from '../store/cartSlice';
import { useRenderCount } from '../hooks/useRenderCount';

export function CartItem({ item }) {
  const dispatch = useDispatch();
  const theme = useSelector(state => state.ui.theme);
  const renderCount = useRenderCount('CartItem');

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: '1rem',
      padding: '1rem 1.25rem',
      borderBottom: theme === 'dark' ? '1px solid rgba(148, 163, 184, 0.14)' : '1px solid rgba(148, 163, 184, 0.16)',
      backgroundColor: theme === 'dark' ? '#334155' : '#ffffff',
      color: theme === 'dark' ? '#f8fafc' : '#0f172a'
    }}>
      <div style={{ minWidth: 0 }}>
        <h4 style={{ margin: '0 0 0.35rem 0', fontSize: '1rem' }}>{item.name}</h4>
        <p style={{ margin: 0, opacity: 0.9 }}>${item.price} x {item.quantity} = ${(item.price * item.quantity).toFixed(2)}</p>
        {renderCount && <small data-testid="render-count" style={{ marginTop: '0.45rem' }}>Renders: {renderCount}</small>}
      </div>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
        <button
          onClick={() => dispatch(updateQuantity({
            productId: item.productId,
            quantity: item.quantity - 1
          }))}
          style={{
            minWidth: '42px',
            padding: '0.45rem 0.7rem',
            background: 'linear-gradient(135deg, #f59e0b, #d97706)',
            color: '#fff',
            border: 'none',
            borderRadius: '12px',
            cursor: 'pointer',
            fontWeight: 700
          }}
        >
          −
        </button>
        <button
          onClick={() => dispatch(updateQuantity({
            productId: item.productId,
            quantity: item.quantity + 1
          }))}
          style={{
            minWidth: '42px',
            padding: '0.45rem 0.7rem',
            background: 'linear-gradient(135deg, #f59e0b, #d97706)',
            color: '#fff',
            border: 'none',
            borderRadius: '12px',
            cursor: 'pointer',
            fontWeight: 700
          }}
        >
          +
        </button>
        <button
          onClick={() => dispatch(removeFromCart(item.productId))}
          style={{
            padding: '0.45rem 0.8rem',
            background: 'linear-gradient(135deg, #ef4444, #b91c1c)',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            cursor: 'pointer',
            fontWeight: 700
          }}
        >
          Remove
        </button>
      </div>
    </div>
  );
}
