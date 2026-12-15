import { Link } from "react-router-dom";
import { SquarePen } from "lucide-react";

export const Logo = () => <Link to="/" className="logo"><SquarePen size={22} />Blogify</Link>;

export default function Navbar() {
  return (
    <header className="navbar"><div className="container">
      <Logo />
      <nav><Link to="/">Home</Link><Link to="/posts">Posts</Link><Link to="/login" className="btn">Login</Link></nav>
    </div></header>
  );
}