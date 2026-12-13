import { clearAuth } from "../redux/auth/slice";
import { store } from "../redux/store";

export const handleSessionExpired = () => {
  store.dispatch(clearAuth());
  window.location.href = "/login";
};