import axios from "axios";
export const baseURL = import.meta.env.VITE_SERVER_URL;

export const logout = async () => {
  return await axios.post(`${baseURL}/api/auth/logout`);
};

export const login = async (email, password) => {
  try {
    const loggedUser = await axios.post(`${baseURL}/api/auth/login`, {
      email,
      password,
    });
    return loggedUser.data.data;
  } catch (err) {
    console.log(err);
  }
};

export const register = async (username, email, password) => {
  try {
    const registeredUser = await axios.post(`${baseURL}/api/auth/register`, {
      username,
      email,
      password,
    });

    return registeredUser.data.data;
  } catch (err) {
    console.log(err);
  }
};

export const getUser = async () => {
  try {
    return await axios.get("/api/auth/me");
  } catch (err) {
    console.error(err);
  }
};
