import axios from "axios";
import { startLoading, stopLoading } from "./loader";

const api = axios.create({
  baseURL: import.meta.env.VITE_USERS_API,
});

api.interceptors.request.use(
  (config) => {
    startLoading();
    return config;
  },
  (error) => {
    stopLoading();
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    stopLoading();
    return response;
  },
  (error) => {
    stopLoading();
    return Promise.reject(error);
  }
);

export default api;