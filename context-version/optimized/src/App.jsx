import React from 'react';
import { CartProvider } from './contexts/CartContext';
import { UserProvider } from './contexts/UserContext';
import { UIProvider } from './contexts/UIContext';
import { Header } from './components/Header';
import { ProductListPage } from './components/ProductListPage';
import { CartSidebar } from './components/CartSidebar';

function AppContent() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />
      <main style={{ width: '100%', flex: 1, padding: '1.5rem 1rem 2.5rem' }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto', display: 'grid', gap: '1.5rem' }}>
          <ProductListPage />
        </div>
      </main>
      <CartSidebar />
    </div>
  );
}

export function App() {
  return (
    <UserProvider>
      <UIProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
      </UIProvider>
    </UserProvider>
  );
}
