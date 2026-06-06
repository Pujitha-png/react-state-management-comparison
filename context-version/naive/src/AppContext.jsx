import React, { createContext, useReducer } from 'react';

export const AppContext = createContext();

const initialState = {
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
  }
};

const mockProducts = [
  { id: '1', name: 'Laptop', price: 999.99, image: '💻' },
  { id: '2', name: 'Phone', price: 699.99, image: '📱' },
  { id: '3', name: 'Tablet', price: 399.99, image: '📱' },
  { id: '4', name: 'Headphones', price: 199.99, image: '🎧' },
  { id: '5', name: 'Watch', price: 299.99, image: '⌚' },
  { id: '6', name: 'Camera', price: 1299.99, image: '📷' }
];

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingItem = state.cart.items.find(item => item.productId === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: {
            ...state.cart,
            items: state.cart.items.map(item =>
              item.productId === action.payload.id
                ? { ...item, quantity: item.quantity + 1 }
                : item
            )
          }
        };
      }
      return {
        ...state,
        cart: {
          ...state.cart,
          items: [...state.cart.items, {
            productId: action.payload.id,
            name: action.payload.name,
            price: action.payload.price,
            quantity: 1
          }]
        }
      };
    }
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: {
          ...state.cart,
          items: state.cart.items.filter(item => item.productId !== action.payload)
        }
      };
    case 'UPDATE_QUANTITY':
      return {
        ...state,
        cart: {
          ...state.cart,
          items: state.cart.items.map(item =>
            item.productId === action.payload.productId
              ? { ...item, quantity: Math.max(1, action.payload.quantity) }
              : item
          )
        }
      };
    case 'TOGGLE_CART':
      return {
        ...state,
        cart: {
          ...state.cart,
          isOpen: !state.cart.isOpen
        }
      };
    case 'SET_THEME':
      return {
        ...state,
        ui: {
          ...state.ui,
          theme: action.payload
        }
      };
    case 'SET_NOTIFICATION':
      return {
        ...state,
        ui: {
          ...state.ui,
          notification: action.payload
        }
      };
    case 'LOGIN_USER':
      return {
        ...state,
        user: {
          name: action.payload,
          isLoggedIn: true
        }
      };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const value = {
    state,
    dispatch,
    products: mockProducts
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}
