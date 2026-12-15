import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Logo } from "../../Components/Navbar";

export default function Login() {
  const navigate = useNavigate();
  const submit = (e) => { e.preventDefault(); navigate("/admin"); };
  return (
    <div className="login">
      <Logo />
      <Link to="/" className="back"><ArrowLeft size={16} />Back to Home</Link>
      <form className="card" onSubmit={submit}>
        <h1>Welcome Back</h1><p>Enter your credentials to access your account</p>
        <label>Email<input type="email" placeholder="name@example.com" required /></label>
        <label>Password<input type="password" placeholder="••••••••" required /></label>
        <button className="btn">Login</button>
        <p className="signup">Don’t have an account? <Link to="/login" className="link">Sign up</Link></p>
      </form>
    </div>
  );
}