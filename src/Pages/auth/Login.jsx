import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Logo } from "../../Components/Navbar";

const API = "https://blogify-oquvchi.vercel.app/api/auth/login";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ login: "", password: "" });
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError(""); setInfo("");
    setBusy(true);
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ login: form.login.trim(), password: form.password }),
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
        <h1>Welcome Back</h1><p>Enter your credentials to access your account</p>
        <label>Login<input autoComplete="off" placeholder="Login" value={form.login} onChange={(e) => setForm({ ...form, login: e.target.value })} required /></label>
        <label>Password<input type="password" autoComplete="new-password" placeholder="••••••••" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required /></label>
        {error && <p style={{ color: "#ef4444", margin: "0 0 12px" }}>{error}</p>}
        {info && <p style={{ color: "#4346ef", margin: "0 0 12px" }}>{info}</p>}
        <button className="btn" disabled={busy}>{busy ? "..." : "Login"}</button>
        <p className="signup">
          Don’t have an account?{" "}
          <a href="#" className="link" onClick={(e) => { e.preventDefault(); setError(""); setInfo("Ro'yxatdan o'tish mavjud emas: backendda faqat admin kirishi bor."); }}>Sign up</a>
        </p>
      </form>
    </div>
  );
}