import react,{ useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Eye, EyeOff, ShieldCheck } from "lucide-react";
import api from "../services/api";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault(); setError(""); setSuccess("");
    if (form.password !== form.confirmPassword) return setError("Passwords do not match.");
    if (form.password.length < 8) return setError("Password must contain at least 8 characters.");
    setSubmitting(true);
    try {
      const { data } = await api.post("/auth/register", { name: form.name, email: form.email, password: form.password });
      setSuccess(data.message);
      setTimeout(() => navigate("/login", { replace: true, state: { email: form.email } }), 900);
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create your account. Please try again.");
    } finally { setSubmitting(false); }
  }

  return (
    <div className="auth-grid register-grid">
      <section className="auth-visual"><div className="visual-orb orb-one" /><div className="visual-orb orb-two" /><div className="visual-content"><div className="visual-tag"><ShieldCheck size={15} /> YOUR SPACE STARTS HERE</div><h1>Make room for<br /><span>what matters.</span></h1><p>Create your account and enjoy a personal workspace built around simplicity, clarity, and security.</p><div className="benefit-list"><div><span>01</span><strong>Simple account management</strong></div><div><span>02</span><strong>Private personal dashboard</strong></div><div><span>03</span><strong>Secure sign-in experience</strong></div></div><div className="visual-bottom"><span className="visual-line" /> A better way to stay organized.</div></div></section>
      <section className="auth-panel"><div className="auth-form-wrap register-form-wrap"><div className="mobile-brand"><span className="brand-mark"><ShieldCheck size={20} /></span> secure<span className="brand-accent">desk</span></div><div className="form-eyebrow">GET STARTED</div><h2>Create your account</h2><p className="form-subtitle">Set up your personal workspace in a few steps.</p>
        {error && <div className="alert alert-error" role="alert">{error}</div>}{success && <div className="alert alert-success" role="status">{success}</div>}
        <form onSubmit={handleSubmit} className="auth-form"><label htmlFor="name">Full name</label><input id="name" name="name" type="text" autoComplete="name" placeholder="Your full name" value={form.name} onChange={update} minLength={2} required /><label htmlFor="email">Email address</label><input id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={update} required /><label htmlFor="password">Password</label><div className="password-field"><input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="At least 8 characters" value={form.password} onChange={update} minLength={8} required /><button type="button" className="password-toggle" aria-label="Toggle password visibility" onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={18} /> : <Eye size={18} />}</button></div><label htmlFor="confirmPassword">Confirm password</label><input id="confirmPassword" name="confirmPassword" type={showPassword ? "text" : "password"} autoComplete="new-password" placeholder="Re-enter your password" value={form.confirmPassword} onChange={update} required /><button className="primary-button" type="submit" disabled={submitting}>{submitting ? "Creating account..." : "Create account"}<ArrowRight size={17} /></button></form>
        <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p><p className="form-footnote"><ShieldCheck size={14} /> Your password is securely hashed before storage.</p></div></section>
    </div>
  );
}
