import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/axios";

const errMsg = (err) => {
  const d = err.response?.data;
  if (!d) return err.message;
  if (d.detail) return d.detail;
  return Object.entries(d)
    .map(([k, v]) => `${k}: ${[].concat(v).join(" ")}`)
    .join(" | ");
};

const saved = localStorage.getItem("user");

export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("access", res.data.access);
      localStorage.setItem("refresh", res.data.refresh);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      return res.data;
    } catch (err) {
      return rejectWithValue(errMsg(err));
    }
  }
);

export const register = createAsyncThunk(
  "auth/register",
  async ({ email, username, password }, { dispatch, rejectWithValue }) => {
    try {
      await api.post("/auth/register", { email, username, password });
      await dispatch(login({ email, password })).unwrap();
    } catch (err) {
      return rejectWithValue(typeof err === "string" ? err : errMsg(err));
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: saved ? JSON.parse(saved) : null,
    access: localStorage.getItem("access"),
    loading: false,
    error: "",
  },
  reducers: {
    logout(state) {
      state.user = null;
      state.access = null;
      localStorage.removeItem("access");
      localStorage.removeItem("refresh");
      localStorage.removeItem("user");
    },
    clearError(state) {
      state.error = "";
    },
  },
  extraReducers: (b) => {
    b.addCase(login.pending, (s) => {
      s.loading = true;
      s.error = "";
    })
      .addCase(login.fulfilled, (s, a) => {
        s.loading = false;
        s.user = a.payload.user;
        s.access = a.payload.access;
      })
      .addCase(login.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload || "Login failed";
      })
      .addCase(register.pending, (s) => {
        s.loading = true;
        s.error = "";
      })
      .addCase(register.fulfilled, (s) => {
        s.loading = false;
      })
      .addCase(register.rejected, (s, a) => {
        s.loading = false;
        s.error = a.payload || "Registration failed";
      });
  },
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;