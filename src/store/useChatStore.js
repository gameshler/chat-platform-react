import toast from "react-hot-toast";
import { create } from "zustand";
import { getUsers } from "../lib/api";

export const useChatStore = create((set) => ({
  users: [],
  getUsers: async () => {
    try {
      const res = await getUsers();
      set({ users: res.data });
    } catch (error) {
      toast.error(error.response.data.message || "An Error occured");
    }
  },
}));
