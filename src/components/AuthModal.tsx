import { useState } from "react";
import { X, Eye, EyeOff, Lock, Mail, User, Shield } from "lucide-react";
import { useStore } from "../store/useStore";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const { login, register, addNotification } = useStore();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const validate = () => {
    const errs: Record<string, string> = {};
    if (mode === "register" && !form.name.trim()) errs.name = "Name is required";
    if (!form.email.includes("@")) errs.email = "Valid email required";
    if (form.password.length < 6) errs.password = "Password must be at least 6 characters";
    if (mode === "register" && form.password !== form.confirmPassword) errs.confirmPassword = "Passwords don't match";
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));

    if (mode === "login") {
      const ok = login(form.email, form.password);
      if (ok) {
        addNotification("Welcome back! 👋", "success");
        onClose();
      } else {
        setErrors({ general: "Invalid email or password. Try: admin@marketmingle.com / password123" });
      }
    } else {
      const ok = register(form.name, form.email, form.password);
      if (ok) {
        addNotification("Account created successfully! 🎉", "success");
        onClose();
      } else {
        setErrors({ general: "Email already registered." });
      }
    }
    setLoading(false);
  };

  const demoAccounts = [
    { label: "Admin", email: "admin@marketmingle.com", pass: "password123", color: "var(--primary)" },
    { label: "Customer", email: "sarah@example.com", pass: "password123", color: "var(--info)" },
  ];

  return (
    <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal-box">
        <button onClick={onClose} style={{ position: "absolute", top: 16, right: 16, background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}>
          <X size={22} />
        </button>

        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ fontSize: "2rem", marginBottom: 8 }}>🛍️</div>
          <h2 className="modal-title">{mode === "login" ? "Welcome Back!" : "Join Market Mingle"}</h2>
          <p className="modal-subtitle">{mode === "login" ? "Sign in to your account" : "Create your free account today"}</p>
        </div>

        {/* Demo Quick Login */}
        {mode === "login" && (
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", textAlign: "center", marginBottom: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.5px" }}>
              Quick Demo Login
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {demoAccounts.map((acc) => (
                <button key={acc.label} onClick={() => setForm({ ...form, email: acc.email, password: acc.pass })}
                  style={{ flex: 1, padding: "8px 12px", background: "white", border: `2px solid ${acc.color}`, borderRadius: 8, cursor: "pointer", fontSize: "0.8rem", fontWeight: 700, color: acc.color, transition: "all 0.2s" }}>
                  <Shield size={12} style={{ display: "inline", marginRight: 4 }} />
                  {acc.label} Demo
                </button>
              ))}
            </div>
          </div>
        )}

        {errors.general && (
          <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 8, padding: "10px 14px", marginBottom: 16, color: "#DC2626", fontSize: "0.85rem" }}>
            ⚠️ {errors.general}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {mode === "register" && (
            <div className="form-group">
              <label className="form-label"><User size={14} style={{ display: "inline", marginRight: 4 }} />Full Name</label>
              <input className="form-input" type="text" placeholder="John Doe" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              {errors.name && <span style={{ color: "var(--danger)", fontSize: "0.75rem" }}>{errors.name}</span>}
            </div>
          )}

          <div className="form-group">
            <label className="form-label"><Mail size={14} style={{ display: "inline", marginRight: 4 }} />Email Address</label>
            <input className="form-input" type="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            {errors.email && <span style={{ color: "var(--danger)", fontSize: "0.75rem" }}>{errors.email}</span>}
          </div>

          <div className="form-group">
            <label className="form-label"><Lock size={14} style={{ display: "inline", marginRight: 4 }} />Password</label>
            <div style={{ position: "relative" }}>
              <input className="form-input" type={showPass ? "text" : "password"} placeholder="Min. 6 characters" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} style={{ paddingRight: 44 }} />
              <button type="button" onClick={() => setShowPass(!showPass)} style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}>
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <span style={{ color: "var(--danger)", fontSize: "0.75rem" }}>{errors.password}</span>}
          </div>

          {mode === "register" && (
            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input className="form-input" type="password" placeholder="Repeat password" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} />
              {errors.confirmPassword && <span style={{ color: "var(--danger)", fontSize: "0.75rem" }}>{errors.confirmPassword}</span>}
            </div>
          )}

          {mode === "login" && (
            <div style={{ textAlign: "right", marginBottom: 16 }}>
              <button type="button" style={{ background: "none", border: "none", color: "var(--info)", cursor: "pointer", fontSize: "0.85rem", fontWeight: 600 }}>
                Forgot Password?
              </button>
            </div>
          )}

          <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center", padding: "13px" }} disabled={loading}>
            {loading ? <span className="spinner" style={{ width: 20, height: 20, borderWidth: 2 }} /> : null}
            {loading ? "Please wait..." : mode === "login" ? "Sign In →" : "Create Account →"}
          </button>
        </form>

        <div className="divider">{mode === "login" ? "OR SIGN IN WITH" : "OR REGISTER WITH"}</div>

        <div style={{ display: "flex", gap: 10 }}>
          {[{ icon: "🌐", label: "Google" }, { icon: "📘", label: "Facebook" }].map((s) => (
            <button key={s.label} style={{ flex: 1, padding: "10px", background: "white", border: "1px solid #e5e7eb", borderRadius: 8, cursor: "pointer", fontSize: "0.875rem", fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, transition: "all 0.2s" }}
              onClick={() => addNotification("OAuth login coming soon!", "info")}>
              <span>{s.icon}</span> {s.label}
            </button>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 20, fontSize: "0.875rem", color: "var(--text-muted)" }}>
          {mode === "login" ? "Don't have an account? " : "Already have an account? "}
          <button onClick={() => { setMode(mode === "login" ? "register" : "login"); setErrors({}); }}
            style={{ background: "none", border: "none", color: "var(--primary)", fontWeight: 700, cursor: "pointer", fontSize: "0.875rem" }}>
            {mode === "login" ? "Sign Up" : "Sign In"}
          </button>
        </div>
      </div>
    </div>
  );
}
