import toast from "react-hot-toast";
import { create } from "zustand";
import {
  login,
  logout,
  register,
  resetPassword,
  sendPasswordResetEmail,
  updateProfile,
  verifyEmail,
} from "../lib/api";
import { io } from "socket.io-client";

export const useAuthStore = create((set, get) => ({
  user: null,
  isUpdatingProfile: false,
  onlineUsers: [],
  socket: null,

  register: async (data) => {
    try {
      const res = await register(data);
      set({ user: res.data });
      toast.success("Registered successfuly");
      get().connectSocket();
    } catch (error) {
      console.error("Error registering:", error);
      toast.error(error.response.data.message || "An Error occured");
    }
  },
  login: async (data) => {
    try {
      const res = await login(data);
      set({ user: res.data });
      toast.success("Logged In successfuly");
      get().connectSocket();
    } catch (error) {
      console.error("Error logging in:", error);
      toast.error(error.response.data.message || "An Error occured");
    }
  },
  logout: async () => {
    try {
      await logout();
      set({ user: null });
      toast.success("Logged Out successfuly");
      get().disconnectSocket();
    } catch (error) {
      console.error("Error logging out:", error);
      toast.error(error.response.data.message || "An Error occured");
    }
  },
  sendPasswordResetEmail: async (email) => {
    try {
      await sendPasswordResetEmail(email);
      toast.success("Password Reset Email sent successfuly");
    } catch (error) {
      console.error("Error sending password reset email:", error);
      toast.error(error.response.data.message || "An Error occured");
    }
  },
  resetPassword: async ({ verificationCode, password }) => {
    try {
      await resetPassword({ verificationCode, password });
      toast.success("Password updated successfully!");
    } catch (error) {
      console.error("Error resetting password:", error);
      toast.error(error.response.data.message || "An Error occured");
    }
  },
  verifyEmail: async (verificationCode) => {
    try {
      const res = await verifyEmail(verificationCode);
      set({ user: res.data });
      toast.success("Email Verified successfuly");
      return res.data;
    } catch (error) {
      console.error("Error verifying email:", error);
      toast.error(error.response.data.message || "An Error occured");
    }
  },
  updateProfile: async ({ email, profilePic }) => {
    set({ isUpdatingProfile: true });
    try {
      const res = await updateProfile({ email, profilePic });
      set({ user: res.data });
      toast.success("Profile Updated successfuly");
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error(error.response.data.message || "An Error occured");
    } finally {
      set({ isUpdatingProfile: false });
    }
  },
  connectSocket: () => {
    const { user } = get();
    if (!user || get().socket?.connected) return;
    const socket = io(import.meta.env.VITE_API_URL, {
      query: {
        userId: user._id,
      },
    });
    socket.connect();
    set({ socket: socket });
    socket.on("getOnlineUsers", (userIds) => {
      set({ onlineUsers: userIds });
    });
  },
  disconnectSocket: () => {
    if (get().socket?.connected) get().socket.disconnect();
  },
}));
