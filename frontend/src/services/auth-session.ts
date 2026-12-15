let sessionExpiredHandler: (() => void) | undefined;

export const setSessionExpiredHandler = (handler: () => void) => {
  sessionExpiredHandler = handler;
};

export const handleSessionExpired = () => {
  sessionExpiredHandler?.();

  if (
    window.location.pathname !== "/login" &&
    window.location.pathname !== "/register"
  ) {
    window.location.href = "/login";
  }
};
