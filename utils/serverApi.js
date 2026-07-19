import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const API_URL = "https://expense-backend-dun-xi.vercel.app";

const api = axios.create({
  baseURL: `${API_URL}/api`,
  withCredentials: true,
});

// Har request se pehle token add hoga
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

export default api;
