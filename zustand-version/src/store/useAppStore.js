import { create } from 'zustand';

export const mockProducts = [
  { id: '1', name: 'Laptop', price: 999.99, image: '💻' },
  { id: '2', name: 'Phone', price: 699.99, image: '📱' },
  { id: '3', name: 'Tablet', price: 399.99, image: '📱' },
  { id: '4', name: 'Headphones', price: 199.99, image: '🎧' },
  { id: '5', name: 'Watch', price: 299.99, image: '⌚' },
  { id: '6', name: 'Camera', price: 1299.99, image: '📷' }
];

export const useAppStore = create((set, get) => ({
  // State
  cart: {
    items: [],
    isOpen: false
  },
  user: {
    name: 'Guest',
    isLoggedIn: false
  },
  ui: {
    theme: 'light',
    notification: null
  },

  // Cart Actions
  addToCart: (product) =>
    set((state) => {
      const existingItem = state.cart.items.find(item => item.productId === product.id);
      if (existingItem) {
        return {
          cart: {
            ...state.cart,
            items: state.cart.items.map(item =>
              item.productId === product.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          }
        };
      }
      return {
        cart: {
          ...state.cart,
          items: [...state.cart.items, {
            productId: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
          }]
        }
      };
    }),

  removeFromCart: (productId) =>
    set((state) => ({
      cart: {
        ...state.cart,
        items: state.cart.items.filter(item => item.productId !== productId)
      }
    })),

  updateQuantity: (productId, quantity) =>
    set((state) => ({
      cart: {
        ...state.cart,
        items: state.cart.items.map(item =>
          item.productId === productId
            ? { ...item, quantity: Math.max(1, quantity) }
            : item
        )
      }
    })),

  toggleCart: () =>
    set((state) => ({
      cart: {
        ...state.cart,
        isOpen: !state.cart.isOpen
      }
    })),

  // User Actions
  loginUser: (name) =>
    set({
      user: {
        name,
        isLoggedIn: true
      }
    }),

  // UI Actions
  setTheme: (theme) =>
    set((state) => ({
      ui: {
        ...state.ui,
        theme
      }
    })),

  setNotification: (notification) =>
    set((state) => ({
      ui: {
        ...state.ui,
        notification
      }
    }))
}));
