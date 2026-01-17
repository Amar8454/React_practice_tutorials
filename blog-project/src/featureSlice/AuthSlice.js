import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  status: false,
  userData: null,
};

const AuthSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      (state.status = true), (state.userData = action.payload.userData);
    },

    logOut: (state, action) => {
      state.status = false;
      state.userData = null;
    },
  },
});

export const { logOut, login } = AuthSlice.actions;
export default AuthSlice.reducer;
