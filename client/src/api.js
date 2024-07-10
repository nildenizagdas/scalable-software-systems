import axios from "axios";
import { getCookie, setCookie, isTokenExpired } from "./helpers";

const API = axios.create({
  baseURL: "http://34.32.14.248:3000/api",
});

API.interceptors.request.use(
  async (config) => {
    const refresh = getCookie("refreshToken");
    const token = getCookie("token");
    if (token && refresh && isTokenExpired(token)) {
      const res = await axios.post("http://34.32.14.248:3000/api/token", {
        refreshToken: refresh,
      });

      if (res.status === 200) {
        setCookie("token", res.data.accessToken);
      }
    }

    const accessToken = getCookie("token");
    if (accessToken) {
      config.headers["Authorization"] = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default API;
