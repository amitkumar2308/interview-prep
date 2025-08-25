import { create } from "zustand";
import axiosClient from "../api/axiosClient";

export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem("token") || "",
  loading: false,
  login: async (email, password) => {
    set({ loading: true });
    try {
      const { data } = await axiosClient.post("/api/auth/login", { email, password });
      localStorage.setItem("token", data.token);
      set({ user: data.user, token: data.token, loading: false });
      return data;
    } catch (e) {
      set({ loading: false });
      throw e;
    }
  },
  register: async (payload) => {
    set({ loading: true });
    try {
      const { data } = await axiosClient.post("/api/auth/register", payload);
      localStorage.setItem("token", data.token);
      set({ user: data.user, token: data.token, loading: false });
      return data;
    } catch (e) {
      set({ loading: false });
      throw e;
    }
  },
  fetchMe: async () => {
    if (!useAuthStore.getState().token) return;
    const { data } = await axiosClient.get("/api/auth/me");
    set({ user: data.user });
  },
  logout: () => {
    localStorage.removeItem("token");
    set({ user: null, token: "" });
  },
}));
