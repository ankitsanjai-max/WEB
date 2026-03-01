import React, { useState } from "react";
import { ShoppingCart, Search, User, Heart, Bell, ChevronDown, LogOut, Settings, Package, LayoutDashboard, Globe } from "lucide-react";
import { useStore } from "../store/useStore";
import { categories } from "../data/products";

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  onOpenAuth: () => void;
  onOpenCart: () => void;
}

export function Navbar({ onNavigate, currentPage, onOpenAuth, onOpenCart }: NavbarProps) {
  const { isLoggedIn, currentUser, logout, cart, wishlist, searchQuery, setSearchQuery, selectedCategory, setSelectedCategory, addNotification } = useStore();
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [searchCat, setSearchCat] = useState("all");

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    addNotification("Logged out successfully", "info");
    onNavigate("home");
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onNavigate("products");
    }
  };

  return (
    <>
      <nav className="navbar">
        <div style={{ maxWidth: 1440, margin: "0 auto", display: "flex", alignItems: "center", gap: 16, padding: "10px 0" }}>
          {/* Logo */}
          <button onClick={() => onNavigate("home")} className="navbar-brand" style={{ flexShrink: 0, background: "none", border: "none", cursor: "pointer" }}>
            Market<span>Mingle</span>
          </button>

          {/* Search */}
          <form onSubmit={handleSearch} className="nav-search" style={{ flex: 1 }}>
            <select value={searchCat} onChange={(e) => setSearchCat(e.target.value)} style={{ background: "#e8e8e8", border: "none", padding: "10px 12px", fontSize: "0.8rem", color: "#555", cursor: "pointer", borderRight: "1px solid #ccc" }}>
              <option value="all">All</option>
              {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <input
              type="text"
              placeholder="Search for products, brands, and more..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ border: "none", outline: "none", padding: "10px 16px", flex: 1, fontSize: "0.95rem" }}
            />
            <button type="submit" style={{ background: "var(--accent)", border: "none", padding: "10px 16px", cursor: "pointer" }}>
              <Search size={18} />
            </button>
          </form>

          {/* Right Actions */}
          <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
            {/* Language */}
            <button className="nav-icon-btn" style={{ flexDirection: "row", gap: 4 }}>
              <Globe size={16} />
              <span className="value" style={{ fontSize: "0.8rem" }}>EN</span>
            </button>

            {/* Auth / Profile */}
            {isLoggedIn ? (
              <div style={{ position: "relative" }}>
                <button className="nav-icon-btn" onClick={() => setShowUserMenu(!showUserMenu)}>
                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <img src={currentUser?.avatar} alt="avatar" style={{ width: 30, height: 30, borderRadius: "50%", border: "2px solid rgba(255,255,255,0.3)" }} />
                    <div style={{ textAlign: "left" }}>
                      <div className="label">Hello,</div>
                      <div className="value" style={{ display: "flex", alignItems: "center", gap: 2 }}>
                        {currentUser?.name.split(" ")[0]} <ChevronDown size={12} />
                      </div>
                    </div>
                  </div>
                </button>
                {showUserMenu && (
                  <div style={{ position: "absolute", top: "calc(100% + 8px)", right: 0, background: "white", borderRadius: 12, boxShadow: "0 12px 40px rgba(0,0,0,0.15)", border: "1px solid #e5e7eb", width: 220, zIndex: 1000, overflow: "hidden" }}>
                    <div style={{ padding: "16px", background: "linear-gradient(135deg, #131921, #1a2332)", color: "white" }}>
                      <div style={{ fontWeight: 700, marginBottom: 2 }}>{currentUser?.name}</div>
                      <div style={{ fontSize: "0.75rem", color: "#9ca3af" }}>{currentUser?.email}</div>
                      <div style={{ fontSize: "0.7rem", background: currentUser?.role === "admin" ? "var(--primary)" : "#3B82F6", color: "white", padding: "2px 8px", borderRadius: 4, display: "inline-block", marginTop: 6, textTransform: "capitalize" }}>
                        {currentUser?.role}
                      </div>
                    </div>
                    {[
                      { icon: User, label: "My Profile", page: "profile" },
                      { icon: Package, label: "My Orders", page: "orders" },
                      { icon: Heart, label: "Wishlist", page: "wishlist" },
                      ...(currentUser?.role === "admin" ? [{ icon: LayoutDashboard, label: "Admin Dashboard", page: "admin" }] : []),
                      { icon: Settings, label: "Settings", page: "profile" },
                    ].map((item) => (
                      <button key={item.label} onClick={() => { onNavigate(item.page); setShowUserMenu(false); }}
                        style={{ width: "100%", padding: "11px 16px", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, fontSize: "0.875rem", color: "#374151", transition: "background 0.2s", textAlign: "left" }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = "#f9fafb")}
                        onMouseLeave={(e) => (e.currentTarget.style.background = "none")}>
                        <item.icon size={16} style={{ color: "var(--text-muted)" }} /> {item.label}
                      </button>
                    ))}
                    <div style={{ borderTop: "1px solid #e5e7eb" }}>
                      <button onClick={handleLogout}
                        style={{ width: "100%", padding: "11px 16px", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 10, fontSize: "0.875rem", color: "var(--danger)" }}>
                        <LogOut size={16} /> Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button className="nav-icon-btn" onClick={onOpenAuth}>
                <User size={18} />
                <div>
                  <div className="label">Hello, Sign In</div>
                  <div className="value">Account & Lists <ChevronDown size={10} style={{ display: "inline" }} /></div>
                </div>
              </button>
            )}

            {/* Returns & Orders */}
            <button className="nav-icon-btn" onClick={() => isLoggedIn ? onNavigate("orders") : onOpenAuth()}>
              <div>
                <div className="label">Returns</div>
                <div className="value">& Orders</div>
              </div>
            </button>

            {/* Wishlist */}
            <button className="nav-icon-btn" onClick={() => isLoggedIn ? onNavigate("wishlist") : onOpenAuth()} style={{ position: "relative" }}>
              <Heart size={22} />
              {wishlist.length > 0 && (
                <span className="cart-badge">{wishlist.length}</span>
              )}
            </button>

            {/* Notifications */}
            <button className="nav-icon-btn" style={{ position: "relative" }}>
              <Bell size={22} />
              <span className="cart-badge" style={{ background: "var(--success)" }}>3</span>
            </button>

            {/* Cart */}
            <button className="nav-icon-btn" onClick={onOpenCart} style={{ position: "relative", background: "rgba(240,192,64,0.15)", borderRadius: 8 }}>
              <ShoppingCart size={26} style={{ color: "var(--accent)" }} />
              <span style={{ color: "var(--accent)", fontSize: "0.8rem", fontWeight: 700 }}>Cart</span>
              {cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Category Bar */}
      <div className="category-bar">
        <div style={{ display: "flex", maxWidth: 1440, margin: "0 auto", width: "100%" }}>
          <button className={`category-bar-item ${selectedCategory === "all" ? "active" : ""}`} onClick={() => { setSelectedCategory("all"); onNavigate("products"); }}>
            ☰ All Categories
          </button>
          <button className="category-bar-item" onClick={() => onNavigate("home")}>🏠 Home</button>
          {categories.map((cat) => (
            <button key={cat.id} className={`category-bar-item ${selectedCategory === cat.id ? "active" : ""}`}
              onClick={() => { setSelectedCategory(cat.id); onNavigate("products"); }}>
              {cat.icon} {cat.name}
            </button>
          ))}
          <button className="category-bar-item" style={{ color: "var(--accent)" }}>🔥 Today's Deals</button>
          <button className="category-bar-item">📱 New Arrivals</button>
        </div>
      </div>
    </>
  );
}
