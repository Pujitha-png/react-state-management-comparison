import React, { useContext } from 'react';
import { UIContext } from '../contexts/UIContext';
import { ProductCard } from './ProductCard';
import { useRenderCount, mockProducts } from '../hooks/useRenderCount';

export function ProductListPage() {
  const { state: uiState } = useContext(UIContext);
  const renderCount = useRenderCount('ProductListPage');

  return (
    <div style={{
      width: '100%',
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '2rem 1.5rem 3rem',
      color: uiState.theme === 'dark' ? '#e2e8f0' : '#0f172a'
    }}>
      <section style={{
        borderRadius: '24px',
        padding: '1.5rem',
        background: uiState.theme === 'dark' ? 'linear-gradient(180deg, rgba(30, 41, 59, 0.96), rgba(15, 23, 42, 0.96))' : 'linear-gradient(180deg, #ffffff, #f8fbff)',
        border: uiState.theme === 'dark' ? '1px solid rgba(148, 163, 184, 0.18)' : '1px solid rgba(148, 163, 184, 0.22)',
        boxShadow: '0 18px 40px rgba(15, 23, 42, 0.08)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: '1rem', flexWrap: 'wrap' }}>
          <div>
            <p style={{ marginBottom: '0.35rem', textTransform: 'uppercase', letterSpacing: '0.18em', fontSize: '0.72rem', opacity: 0.7 }}>Catalog</p>
            <h2 style={{ fontSize: '1.6rem', letterSpacing: '-0.03em' }}>Available Products</h2>
            <p style={{ marginTop: '0.35rem', maxWidth: '52rem', opacity: 0.82 }}>
              Add items to the cart, watch the render counters, and compare how each state solution behaves.
            </p>
          </div>
          {renderCount && <small data-testid="render-count" style={{ marginTop: 0 }}>Renders: {renderCount}</small>}
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1rem',
          marginTop: '1.5rem'
        }}>
          {mockProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
