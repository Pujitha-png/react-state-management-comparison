import React from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { CartItem } from './CartItem';
import { toggleCart } from '../store/cartSlice';
import { useRenderCount } from '../hooks/useRenderCount';

export function CartSidebar() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const isOpen = useSelector(state => state.cart.isOpen);
  const theme = useSelector(state => state.ui.theme);
  const renderCount = useRenderCount('CartSidebar');

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (!isOpen) {
    return null;
  }

  return (
    <div style={{
      position: 'fixed',
      right: '1rem',
      top: '84px',
      width: 'min(420px, calc(100vw - 2rem))',
      height: 'calc(100vh - 100px)',
      backgroundColor: theme === 'dark' ? '#0f172a' : '#ffffff',
      color: theme === 'dark' ? '#f8fafc' : '#0f172a',
      boxShadow: '0 18px 45px rgba(15, 23, 42, 0.18)',
      display: 'flex',
      flexDirection: 'column',
      borderRadius: '24px',
      zIndex: 25,
      overflow: 'hidden',
      border: theme === 'dark' ? '1px solid rgba(148, 163, 184, 0.18)' : '1px solid rgba(148, 163, 184, 0.22)'
    }}>
      <div style={{
        padding: '1rem 1.25rem',
        borderBottom: theme === 'dark' ? '1px solid rgba(148, 163, 184, 0.18)' : '1px solid rgba(148, 163, 184, 0.2)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: '0.75rem',
        flexWrap: 'wrap',
        background: theme === 'dark' ? 'rgba(15, 23, 42, 0.92)' : 'rgba(248, 250, 252, 0.96)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <h2 style={{ fontSize: '1.1rem' }}>🛒 Shopping Cart</h2>
          <span style={{ padding: '0.2rem 0.6rem', borderRadius: '999px', background: 'rgba(37, 99, 235, 0.14)', color: 'inherit', fontSize: '0.8rem', fontWeight: 700 }}>{cartItems.length} items</span>
        </div>
        <button
          onClick={() => dispatch(toggleCart())}
          aria-label="Close cart"
          style={{
            marginLeft: 'auto',
            padding: '0.5rem 0.85rem',
            background: 'transparent',
            color: 'inherit',
            border: '1px solid currentColor',
            borderRadius: '12px',
            cursor: 'pointer',
            fontSize: '0.9rem',
            fontWeight: 700
          }}
        >
          Close
        </button>
        {renderCount && <small data-testid="render-count" style={{ marginTop: 0 }}>Renders: {renderCount}</small>}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', background: theme === 'dark' ? 'linear-gradient(180deg, rgba(15,23,42,0.98), rgba(15,23,42,0.98))' : '#ffffff' }}>
        {cartItems.length === 0 ? (
          <div style={{ padding: '2rem', textAlign: 'center', opacity: 0.75 }}>
            Your cart is empty
          </div>
        ) : (
          cartItems.map(item => (
            <CartItem key={item.productId} item={item} />
          ))
        )}
      </div>

      <div style={{
        padding: '1rem 1.25rem',
        borderTop: theme === 'dark' ? '1px solid rgba(148, 163, 184, 0.18)' : '1px solid rgba(148, 163, 184, 0.2)',
        backgroundColor: theme === 'dark' ? '#111827' : '#f8fafc'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontWeight: 700 }}>
          <span>Subtotal:</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <button
          style={{
            width: '100%',
            padding: '0.95rem 1rem',
            background: 'linear-gradient(135deg, #16a34a, #15803d)',
            color: 'white',
            border: 'none',
            borderRadius: '14px',
            cursor: 'pointer',
            fontSize: '1rem',
            fontWeight: 800,
            boxShadow: '0 10px 18px rgba(22, 163, 74, 0.25)'
          }}
        >
          Checkout (${subtotal.toFixed(2)})
        </button>
      </div>
    </div>
  );
}
