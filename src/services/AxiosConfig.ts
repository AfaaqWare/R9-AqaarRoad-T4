import axios, { type AxiosInstance, type AxiosResponse } from "axios";
import { ENV } from "@/config/env";
import { getApiLocale } from "./localeService";
import { TokenService } from "./tokenService";

const axiosInstance: AxiosInstance = axios.create({
  baseURL: ENV.API_URL,
  timeout: ENV.API_TIMEOUT,
  headers: { Accept: "application/json" },
});

axiosInstance.interceptors.request.use((config) => {
  const token = TokenService.getToken();
    
  config.headers = config.headers ?? new axios.AxiosHeaders();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  config.headers["Accept-Language"] = getApiLocale();
  return config;
});

axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error: unknown) => Promise.reject(error),
);

export default axiosInstance;
