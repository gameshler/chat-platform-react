import API from "../config/apiClient";

// auth routes
export const login = async (data) => API.post("/auth/login", data);
export const logout = async () => API.get("/auth/logout");
export const register = async (data) => API.post("/auth/register", data);
export const verifyEmail = async (verificationCode) =>
  API.get(`/auth/email/verify/${verificationCode}`);

export const sendPasswordResetEmail = async (email) =>
  API.post("/auth/password/forgot", { email });

export const resetPassword = async ({ verificationCode, password }) =>
  API.post("/auth/password/reset", { verificationCode, password });
export const updateProfile = async ({ email, profilePic }) =>
  API.put("/auth/update-profile", { email, profilePic });

// session routes
export const getSessions = async () => API.get("/sessions");
export const deleteSession = async (id) => API.delete(`/sessions/${id}`);

// user routes
export const getUser = async () => API.get("/user");
export const getUsers = async () => API.get("/users");

// message routes
export const getMessages = async (id) => API.get(`/messages/${id}`);
export const sendMessages = async (id) => API.post(`/messages/send/${id}`);
