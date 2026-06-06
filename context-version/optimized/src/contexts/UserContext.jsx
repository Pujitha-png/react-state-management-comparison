import React, { createContext, useReducer } from 'react';

export const UserContext = createContext();

const initialState = {
  name: 'Guest',
  isLoggedIn: false
};

function userReducer(state, action) {
  switch (action.type) {
    case 'LOGIN_USER':
      return {
        name: action.payload,
        isLoggedIn: true
      };
    case 'LOGOUT_USER':
      return {
        name: 'Guest',
        isLoggedIn: false
      };
    default:
      return state;
  }
}

export function UserProvider({ children }) {
  const [state, dispatch] = useReducer(userReducer, initialState);

  return (
    <UserContext.Provider value={{ state, dispatch }}>
      {children}
    </UserContext.Provider>
  );
}
