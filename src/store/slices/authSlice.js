import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { auth } from "../../firebase/firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";

// Runs once and keeps listening forever
export const listenAuthState = createAsyncThunk(
  "auth/listen",
  async (_, { dispatch }) => {
    onAuthStateChanged(auth, (user) => {
      dispatch(authSlice.actions.setUser(
        user ? { uid: user.uid, email: user.email } : null
      ));
    });
  }
);

export const loginUser = createAsyncThunk(
  "auth/login",
  async ({ email, password }) => {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    return { uid: cred.user.uid, email: cred.user.email };
  }
);

export const signupUser = createAsyncThunk(
  "auth/signup",
  async ({ email, password }) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    return { uid: cred.user.uid, email: cred.user.email };
  }
);

export const logoutUser = createAsyncThunk("auth/logout", async () => {
  await signOut(auth);
  return null;
});

const authSlice = createSlice({
  name: "auth",
  initialState: { user: null, loading: true, error: null },

  reducers: {
    setUser(state, action) {
      state.user = action.payload;
      state.loading = false;
    }
  },

  extraReducers: (builder) => {
    builder

      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.loading = false;
      })

      // Signup
      .addCase(signupUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(signupUser.fulfilled, (state, action) => {
        state.user = action.payload;
        state.loading = false;
      })

      // Logout
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.loading = false;
      });
  }
});

export const { setUser } = authSlice.actions;
export default authSlice.reducer;
