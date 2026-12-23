import { Navigate, Outlet } from "react-router-dom";
import Sidebar from "../Components/Sidebar";
import { getToken } from "../Data/api";

export default function AdminLayout() {
  if (!getToken()) return <Navigate to="/login" replace />;
  return <div className="admin"><Sidebar /><main><Outlet /></main></div>;
}