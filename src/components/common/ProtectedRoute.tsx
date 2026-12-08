import { Navigate, Outlet } from "react-router-dom";
import { useAppSelectore } from "../../hooks/reduxHooks"


const ProtectedRoute=()=>{
    const isAuthenticated=useAppSelectore((state)=>state.auth.isAuthenticated);
    return isAuthenticated ? (
    <Outlet />
  ) : (
    <Navigate to="/login" replace />
  );

}
export default ProtectedRoute;