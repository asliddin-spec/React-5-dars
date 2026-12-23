import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Logo } from "../../Components/Navbar";

const MY_PASSWORD = "1234";
const API = "https://blogify-oquvchi.vercel.app/api/auth/login";

export default function Login() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (password.trim() !== MY_PASSWORD) return setError("Parol noto'g'ri");
    setBusy(true);
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login: "admin", password: "admin123" }),
      });
      const data = await res.json().catch(() => ({}));
      const token = data.token || data.accessToken || data.access_token || data.data?.token;
      if (!res.ok || !token) throw new Error(data.message || data.error || `Server javobi: ${res.status}`);
      localStorage.setItem("token", token);
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err.message === "Failed to fetch" ? "Serverga ulanib bo'lmadi (internet yoki CORS)" : err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="login">
      <Logo />
      <Link to="/" className="back"><ArrowLeft size={16} />Back to Home</Link>
      <form className="card" onSubmit={submit}>
        <h1>Welcome Back</h1><p>Enter your password to access your account</p>
        <label>Password<input type="password" placeholder="••••" autoComplete="off" value={password} onChange={(e) => setPassword(e.target.value)} /></label>
        {error && <p style={{ color: "#ef4444", margin: "0 0 12px" }}>{error}</p>}
        <button className="btn" disabled={busy}>{busy ? "..." : "Login"}</button>
        <p className="signup">Don’t have an account? <Link to="/login" className="link">Sign up</Link></p>
      </form>
    </div>
  );
}