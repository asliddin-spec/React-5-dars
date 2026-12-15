import { Link } from "react-router-dom";
import { Logo } from "./Navbar";

const icons = [
  "M22 4s-.7 2.100-2 3.400c1.600 10-9.400 17.300-18 11.600 2.200.1 4.400-.6 6-2C3 15.500.5 9.600 3 5c2.200 2.600 5.600 4.100 9 4-.9-4.200 4-6.600 7-3.800 1.100 0 3-1.200 3-1.200z",
  "M15 22v-4a5 5 0 0 0-1-3.500c3 0 6-2 6-5.500a5 5 0 0 0-1-3.500 4 4 0 0 0 0-3.500s-1 0-3 1.500a13 13 0 0 0-7 0C7 2 6 2 6 2a5 5 0 0 0 0 3.500A5.400 5.400 0 0 0 5 9c0 3.500 3 5.500 6 5.500-.8 1-1 2.200-1 3.500v4M9 18c-4.500 2-5-2-7-2",
  "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
];

export default function Footer() {
  return (
    <footer><div className="container">
      <div className="footer-grid">
        <div><Logo /><p>Create, read, and inspire. Discover amazing stories written by talented creators from around the world.</p></div>
        <div><h4>Quick Links</h4><Link to="/">Home</Link><Link to="/posts">Posts</Link><Link to="/login">Login</Link></div>
        <div><h4>Connect</h4><div className="social">
          {icons.map((d) => <svg key={d} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={d} /></svg>)}
        </div></div>
      </div>
      <p className="copy">© 2025 Blogify. All rights reserved.</p>
    </div></footer>
  );
}