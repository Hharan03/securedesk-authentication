import react, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff, LockKeyhole, ShieldCheck } from "lucide-react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const { data } = await api.post("/auth/login", form);
      login(data.token, data.user);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Unable to sign in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-grid">
      <section className="auth-visual">
        <div className="visual-orb orb-one" /><div className="visual-orb orb-two" />
        <div className="visual-content">
          <div className="visual-tag"><ShieldCheck size={15} /> PERSONAL WORKSPACE</div>
          <h1>Everything you need.<br /><span>One secure place.</span></h1>
          <p>A simple, secure way to manage your account and keep your personal workspace organized.</p>
          <div className="visual-card"><div className="visual-card-icon"><LockKeyhole size={19} /></div><div><strong>Privacy comes first</strong><span>Your account is protected with secure authentication.</span></div><span className="secure-check">✓</span></div>
          <div className="visual-bottom"><span className="visual-line" /> Built for focus. Designed for you.</div>
        </div>
      </section>
      <section className="auth-panel">
        <div className="auth-form-wrap">
          <div className="mobile-brand"><span className="brand-mark"><ShieldCheck size={20} /></span> secure<span className="brand-accent">desk</span></div>
          <div className="form-eyebrow">WELCOME BACK</div>
          <h2>Sign in to your account</h2>
          <p className="form-subtitle">Enter your details to access your workspace.</p>
          {error && <div className="alert alert-error" role="alert">{error}</div>}
          <form onSubmit={handleSubmit} className="auth-form">
            <label htmlFor="email">Email address</label>
            <input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={update} required />
            <label htmlFor="password">Password</label>
            <div className="password-field"><input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Enter your password" value={form.password} onChange={update} required /><button type="button" className="password-toggle" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div>
            <button className="primary-button" type="submit" disabled={submitting}>{submitting ? "Signing in..." : "Sign in"}<ArrowRight size={17} /></button>
          </form>
          <p className="auth-switch">New to SecureDesk? <Link to="/register">Create an account</Link></p>
          <p className="form-footnote"><LockKeyhole size={13} /> Your information is encrypted and kept private.</p>
        </div>
      </section>
    </div>
  );
}
