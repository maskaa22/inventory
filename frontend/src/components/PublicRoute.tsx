import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import type { RootState } from "../redux/store";

const PublicRoute = () => {
  const { user } = useSelector((state: RootState) => state.auth);

  return user ? <Navigate to="/orders" replace /> : <Outlet />;
};

export default PublicRoute;
