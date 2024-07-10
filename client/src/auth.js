import { getCookie, setCookie } from "./helpers";
import { API } from "./api";

async function checkTokenExpiry() {
  try {
    const accessToken = getCookie("token");

    if (!accessToken) {
      console.log("Token not found or invalid");
      return;
    }

    const decodedToken = JSON.parse(atob(accessToken.split(".")[1]));
    const currentTimestamp = Math.floor(new Date().getTime() / 1000);
    const expiry = decodedToken.exp;
    const refreshMargin = 600; // 10 min
    const refreshTime = expiry - refreshMargin;

    if (currentTimestamp >= refreshTime) {
      const refreshToken = getCookie("refreshToken");
      const res = await API.post("/token", {
        refreshToken: refreshToken,
      });
      if (res.status === 200) {
        setCookie("token", res.data.accessToken);
      }
    }
  } catch (error) {
    console.error("Error checking or handling token expiry:", error);
    // window.location.href = '/login'; // TODO: Redirect to login page in case of error
  }
}

export { checkTokenExpiry };
