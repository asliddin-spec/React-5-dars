import { NavLink, Link } from "react-router-dom";
import { LayoutDashboard, FileText, Plus, LogOut } from "lucide-react";
import { Logo } from "./Navbar";

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand"><Logo /><small>Admin Panel</small></div>
      <nav>
        <NavLink to="/admin" end><LayoutDashboard size={18} />Dashboard</NavLink>
        <NavLink to="/admin/posts"><FileText size={18} />Posts</NavLink>
        <NavLink to="/admin/create"><Plus size={18} />Create Post</NavLink>
      </nav>
      <Link to="/login" className="logout" onClick={() => localStorage.removeItem("token")}><LogOut size={18} />Logout</Link>
    </aside>
  );
}