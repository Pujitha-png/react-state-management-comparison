import React, { createContext, useReducer } from 'react';

export const UIContext = createContext();

const initialState = {
  theme: 'light',
  notification: null
};

function uiReducer(state, action) {
  switch (action.type) {
    case 'SET_THEME':
      return {
        ...state,
        theme: action.payload
      };
    case 'SET_NOTIFICATION':
      return {
        ...state,
        notification: action.payload
      };
    default:
      return state;
  }
}

export function UIProvider({ children }) {
  const [state, dispatch] = useReducer(uiReducer, initialState);

  return (
    <UIContext.Provider value={{ state, dispatch }}>
      {children}
    </UIContext.Provider>
  );
}
