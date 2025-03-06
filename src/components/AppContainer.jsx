import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import { Loader2 } from "lucide-react";
import Home from "../pages/Home";
const AppContainer = () => {
  const { user, isLoading } = useAuth();
  return isLoading ? (
    <div className="flex justify-center">
      <Loader2 className="h-8 w-8 animate-spin" />
    </div>
  ) : user ? (
    <>
      <Home />
      <Outlet />
    </>
  ) : (
    <Navigate
      to={"/login"}
      replace
      state={{ redirectUrl: window.location.pathname }}
    />
  );
};

export default AppContainer;
