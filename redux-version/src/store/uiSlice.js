import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  theme: 'light',
  notification: null
};

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setTheme: (state, action) => {
      state.theme = action.payload;
    },
    setNotification: (state, action) => {
      state.notification = action.payload;
    }
  }
});

export const { setTheme, setNotification } = uiSlice.actions;
export default uiSlice.reducer;
