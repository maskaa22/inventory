import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";

const PublicRoute = () => {
  const { user, isAuthChecking } = useSelector(
    (state: RootState) => state.auth,
  );

  if (isAuthChecking) {
    return <div>Loading...</div>;
  }

  return user ? <Navigate to="/orders" replace /> : <Outlet />;
};

export default PublicRoute;
