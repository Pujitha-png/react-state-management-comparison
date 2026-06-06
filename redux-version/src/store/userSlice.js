import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  name: 'Guest',
  isLoggedIn: false
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    loginUser: (state, action) => {
      state.name = action.payload;
      state.isLoggedIn = true;
    },
    logoutUser: (state) => {
      state.name = 'Guest';
      state.isLoggedIn = false;
    }
  }
});

export const { loginUser, logoutUser } = userSlice.actions;
export default userSlice.reducer;
