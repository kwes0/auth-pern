import axios from "axios";
export const baseURL = import.meta.env.VITE_SERVER_URL;


const api = axios.create({
  baseURL,
  withCredentials: true,
});

export const logout = async () => {
  return await api.post("/api/auth/logout");
};

export const login = async (email, password) => {
  const loggedUser = await api.post("/api/auth/login", {
    email,
    password,
  });
  return loggedUser.data.data;
};

export const register = async (username, email, password) => {
  const registeredUser = await api.post("/api/auth/register", {
    username,
    email,
    password,
  });

  return registeredUser.data.data;
};

export const getUser = async () => {
  const user = await api.get("/api/auth/me");
  return user.data.data;
};
