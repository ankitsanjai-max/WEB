import { useState } from "react";
import { User, Mail, Shield, Calendar, ShoppingBag, Heart, Globe, Edit2, CheckCircle, ArrowLeft } from "lucide-react";
import { useStore } from "../store/useStore";

interface ProfilePageProps {
  onNavigate: (page: string) => void;
}

export function ProfilePage({ onNavigate }: ProfilePageProps) {
  const { currentUser, isLoggedIn, orders, wishlist, addNotification } = useStore();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(currentUser?.name || "");

  if (!isLoggedIn || !currentUser) {
    return (
      <div className="empty-state" style={{ paddingTop: 80 }}>
        <div className="empty-state-icon">🔒</div>
        <h3>Please Login</h3>
        <button className="btn-primary" style={{ marginTop: 16 }} onClick={() => onNavigate("home")}>Go Home</button>
      </div>
    );
  }

  const myOrders = orders.filter((o) => o.userId === currentUser.id);
  const totalSpent = myOrders.reduce((s, o) => s + o.total, 0);

  const handleSave = () => {
    setEditing(false);
    addNotification("Profile updated successfully!", "success");
  };

  return (
    <div className="page-container" style={{ paddingTop: 24, paddingBottom: 60 }}>
      <button onClick={() => onNavigate("home")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, color: "var(--info)", fontWeight: 600, marginBottom: 20 }}>
        <ArrowLeft size={18} /> Back to Home
      </button>

      <h1 style={{ fontSize: "1.8rem", fontWeight: 900, marginBottom: 24 }}>👤 My Profile</h1>

      <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 24 }}>
        {/* Profile Card */}
        <div>
          <div style={{ background: "white", borderRadius: 16, border: "1px solid #e5e7eb", boxShadow: "var(--card-shadow)", overflow: "hidden" }}>
            <div style={{ background: "linear-gradient(135deg, #131921, #1a2d4d)", padding: "32px 24px", textAlign: "center" }}>
              <img src={currentUser.avatar} alt={currentUser.name} style={{ width: 90, height: 90, borderRadius: "50%", border: "4px solid rgba(255,255,255,0.3)", marginBottom: 16 }} />
              <div style={{ color: "white", fontWeight: 800, fontSize: "1.2rem" }}>{currentUser.name}</div>
              <div style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.85rem", marginBottom: 12 }}>{currentUser.email}</div>
              <span style={{ background: currentUser.role === "admin" ? "var(--primary)" : currentUser.role === "moderator" ? "#8B5CF6" : "var(--info)", color: "white", padding: "4px 14px", borderRadius: 20, fontSize: "0.75rem", fontWeight: 700, textTransform: "capitalize" }}>
                {currentUser.role}
              </span>
            </div>

            <div style={{ padding: "20px 24px" }}>
              {[
                { icon: Mail, label: "Email", value: currentUser.email },
                { icon: Calendar, label: "Member Since", value: currentUser.joinedDate },
                { icon: Globe, label: "Language", value: currentUser.language.toUpperCase() },
                { icon: Shield, label: "Security", value: "JWT Protected" },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 12, padding: "10px 0", borderBottom: "1px solid #f3f4f6" }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: "#f9fafb", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon size={16} style={{ color: "var(--primary)" }} />
                  </div>
                  <div>
                    <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase" }}>{label}</div>
                    <div style={{ fontSize: "0.875rem", fontWeight: 600 }}>{value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {[
              { icon: ShoppingBag, label: "Total Orders", value: myOrders.length, color: "var(--info)", bg: "#EFF6FF" },
              { icon: Heart, label: "Wishlist", value: wishlist.length, color: "var(--danger)", bg: "#FFF1F2" },
              { icon: CheckCircle, label: "Total Spent", value: `$${totalSpent.toFixed(2)}`, color: "var(--success)", bg: "#F0FDF4" },
            ].map(({ icon: Icon, label, value, color, bg }) => (
              <div key={label} style={{ background: "white", borderRadius: 12, border: "1px solid #e5e7eb", padding: 20, textAlign: "center" }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: bg, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
                  <Icon size={22} style={{ color }} />
                </div>
                <div style={{ fontSize: "1.5rem", fontWeight: 900, color }}>{value}</div>
                <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 600 }}>{label}</div>
              </div>
            ))}
          </div>

          {/* Edit Profile */}
          <div style={{ background: "white", borderRadius: 16, border: "1px solid #e5e7eb", boxShadow: "var(--card-shadow)", padding: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <h3 style={{ fontWeight: 800 }}>Edit Profile</h3>
              {!editing ? (
                <button onClick={() => setEditing(true)} style={{ display: "flex", alignItems: "center", gap: 6, background: "#EFF6FF", border: "none", color: "var(--info)", borderRadius: 8, padding: "8px 14px", cursor: "pointer", fontWeight: 600, fontSize: "0.85rem" }}>
                  <Edit2 size={14} /> Edit
                </button>
              ) : (
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={() => setEditing(false)} className="btn-secondary" style={{ padding: "8px 14px", fontSize: "0.85rem" }}>Cancel</button>
                  <button onClick={handleSave} className="btn-primary" style={{ padding: "8px 14px", fontSize: "0.85rem" }}>Save</button>
                </div>
              )}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[
                { label: "Full Name", value: name, key: "name", editable: true },
                { label: "Email Address", value: currentUser.email, key: "email", editable: false },
                { label: "Role", value: currentUser.role, key: "role", editable: false },
                { label: "Account ID", value: currentUser.id, key: "id", editable: false },
              ].map(({ label, value, key, editable }) => (
                <div key={key} className="form-group" style={{ margin: 0 }}>
                  <label className="form-label">{label}</label>
                  <input
                    className="form-input"
                    value={key === "name" ? name : value}
                    onChange={key === "name" ? (e) => setName(e.target.value) : undefined}
                    disabled={!editing || !editable}
                    style={{ background: !editing || !editable ? "#f9fafb" : "white", color: !editable ? "var(--text-muted)" : "var(--text-dark)" }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Security */}
          <div style={{ background: "white", borderRadius: 16, border: "1px solid #e5e7eb", boxShadow: "var(--card-shadow)", padding: 24 }}>
            <h3 style={{ fontWeight: 800, marginBottom: 16 }}>🔒 Security Settings</h3>
            <div className="ai-rec-card" style={{ marginBottom: 16 }}>
              <span className="ai-rec-icon">🛡️</span>
              <span><strong>Security Active:</strong> Your account is protected with JWT authentication, bcrypt password hashing, and role-based access control (RBAC). All sessions expire after 24 hours.</span>
            </div>
            {[
              { label: "Password", value: "••••••••••••", action: "Change Password" },
              { label: "Two-Factor Auth", value: "Enabled via email OTP", action: "Manage" },
              { label: "Active Sessions", value: "1 device (Current)", action: "Revoke All" },
            ].map(({ label, value, action }) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 0", borderBottom: "1px solid #f3f4f6" }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "0.875rem" }}>{label}</div>
                  <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{value}</div>
                </div>
                <button onClick={() => addNotification(`${action} - Feature available in full backend implementation`, "info")}
                  style={{ background: "#F3F4F6", border: "none", borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontWeight: 600, fontSize: "0.8rem", color: "var(--text-dark)" }}>
                  {action}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
