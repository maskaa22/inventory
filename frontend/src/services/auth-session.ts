import { clearAuth } from "../redux/auth/slice";
import { store } from "../redux/store";

export const handleSessionExpired = () => {
  store.dispatch(clearAuth());

  if (
    window.location.pathname !== "/login" &&
    window.location.pathname !== "/register"
  ) {
    window.location.href = "/login";
  }
};
