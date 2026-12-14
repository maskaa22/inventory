import { Navigate, Outlet } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../redux/store";
import { useEffect } from "react";
import { getMe } from "../redux/auth/operations";

const PrivateRoute = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(getMe())
      .unwrap()
      .catch(() => {
        console.log("User is not authenticated");
      });
  }, [dispatch]);

  const { user, isAuthChecking } = useSelector(
    (state: RootState) => state.auth,
  );

  if (isAuthChecking) {
    return <div>Loading...</div>;
  }

  if (!user) return <Navigate to="/login" replace />;
  return <Outlet />;
};

export default PrivateRoute;
