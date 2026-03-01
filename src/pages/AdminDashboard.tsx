import { useState } from "react";
import {
  LayoutDashboard, Package, ShoppingBag, Users, TrendingUp, AlertTriangle,
  CheckCircle, BarChart2, Settings, LogOut, Eye, Edit2, Trash2, Plus, X
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";
import { useStore } from "../store/useStore";
import { products as allProducts } from "../data/products";

interface AdminDashboardProps {
  onNavigate: (page: string) => void;
}

const salesData = [
  { month: "Jul", revenue: 42000, orders: 312 },
  { month: "Aug", revenue: 53000, orders: 398 },
  { month: "Sep", revenue: 47000, orders: 356 },
  { month: "Oct", revenue: 61000, orders: 445 },
  { month: "Nov", revenue: 78000, orders: 589 },
  { month: "Dec", revenue: 95000, orders: 712 },
];

const categoryData = [
  { name: "Electronics", value: 38, color: "#3B82F6" },
  { name: "Fashion", value: 22, color: "#EC4899" },
  { name: "Home", value: 15, color: "#10B981" },
  { name: "Books", value: 12, color: "#F59E0B" },
  { name: "Others", value: 13, color: "#8B5CF6" },
];

const TABS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "orders", label: "Orders", icon: ShoppingBag },
  { id: "products", label: "Products", icon: Package },
  { id: "users", label: "Users", icon: Users },
  { id: "analytics", label: "Analytics", icon: BarChart2 },
];

export function AdminDashboard({ onNavigate }: AdminDashboardProps) {
  const { orders, users, updateOrderStatus, logout, addNotification } = useStore();
  const [activeTab, setActiveTab] = useState("overview");
  const [editingOrder, setEditingOrder] = useState<string | null>(null);

  const totalRevenue = orders.reduce((s, o) => s + o.total, 0);
  const flaggedOrders = orders.filter((o) => o.isFlagged);
  const deliveredOrders = orders.filter((o) => o.status === "delivered").length;

  const handleLogout = () => {
    logout();
    addNotification("Logged out from admin", "info");
    onNavigate("home");
  };

  const statusColors: Record<string, string> = {
    pending: "status-pending",
    paid: "status-paid",
    shipped: "status-shipped",
    delivered: "status-delivered",
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f1f5f9" }}>
      {/* Sidebar */}
      <div className="admin-sidebar">
        <div style={{ padding: "0 24px 24px", borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <div style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--accent)", marginBottom: 4 }}>
            Market<span style={{ color: "var(--primary)" }}>Mingle</span>
          </div>
          <div style={{ fontSize: "0.7rem", color: "#6b7280", fontWeight: 600, textTransform: "uppercase", letterSpacing: 1 }}>
            Admin Console
          </div>
        </div>
        <div style={{ padding: "16px 0" }}>
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className={`admin-nav-item ${activeTab === tab.id ? "active" : ""}`}
              onClick={() => setActiveTab(tab.id)}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>
        <div style={{ marginTop: "auto", padding: "16px 0", borderTop: "1px solid rgba(255,255,255,0.1)" }}>
          <button className="admin-nav-item" onClick={() => onNavigate("home")}>
            <Eye size={18} /> View Store
          </button>
          <button className="admin-nav-item" onClick={handleLogout} style={{ color: "#ef4444" }}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, overflow: "auto" }}>
        {/* Top Bar */}
        <div style={{ background: "white", padding: "16px 32px", borderBottom: "1px solid #e5e7eb", display: "flex", alignItems: "center", justifyContent: "space-between", position: "sticky", top: 0, zIndex: 100 }}>
          <h1 style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--text-dark)" }}>
            {TABS.find((t) => t.id === activeTab)?.label}
          </h1>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {flaggedOrders.length > 0 && (
              <div style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 8, padding: "6px 12px", display: "flex", alignItems: "center", gap: 6, fontSize: "0.8rem", color: "#DC2626", fontWeight: 600 }}>
                <AlertTriangle size={14} /> {flaggedOrders.length} Fraud Alert{flaggedOrders.length > 1 ? "s" : ""}
              </div>
            )}
            <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>🤖 AI Monitoring Active</div>
          </div>
        </div>

        <div style={{ padding: 32 }}>

          {/* OVERVIEW TAB */}
          {activeTab === "overview" && (
            <div>
              {/* KPI Cards */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 20, marginBottom: 32 }}>
                {[
                  { label: "Total Revenue", value: `$${totalRevenue.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`, change: "+23.5%", color: "green", icon: "💰" },
                  { label: "Total Orders", value: orders.length, change: "+18.2%", color: "blue", icon: "📦" },
                  { label: "Total Users", value: users.length, change: "+12.1%", color: "purple", icon: "👥" },
                  { label: "Delivered", value: deliveredOrders, change: "+8.4%", color: "orange", icon: "✅" },
                  { label: "Fraud Alerts", value: flaggedOrders.length, change: "-30%", color: "red", icon: "🚨" },
                ].map((stat) => (
                  <div key={stat.label} className={`stat-card ${stat.color}`}>
                    <div className="stat-icon" style={{ background: stat.color === "green" ? "#D1FAE5" : stat.color === "blue" ? "#DBEAFE" : stat.color === "purple" ? "#EDE9FE" : stat.color === "orange" ? "#FEF3C7" : "#FEE2E2", fontSize: "1.4rem" }}>
                      {stat.icon}
                    </div>
                    <div className="stat-value">{stat.value}</div>
                    <div className="stat-label">{stat.label}</div>
                    <div className={`stat-change ${stat.label === "Fraud Alerts" ? "down" : "up"}`}>
                      {stat.change} vs last month
                    </div>
                  </div>
                ))}
              </div>

              {/* AI Fraud Alert */}
              {flaggedOrders.length > 0 && (
                <div className="fraud-alert" style={{ marginBottom: 24 }}>
                  <span className="fraud-alert-icon">🤖</span>
                  <div className="fraud-alert-text">
                    <div className="fraud-alert-title">AI Fraud Detection – {flaggedOrders.length} Suspicious Order(s) Detected</div>
                    Our ML model has flagged high-value transactions that deviate from normal purchase behavior. Orders above $5,000 or with unusual patterns are automatically reviewed.
                    Flagged: {flaggedOrders.map((o) => o.id).join(", ")}
                  </div>
                </div>
              )}

              {/* Charts */}
              <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24, marginBottom: 24 }}>
                <div className="chart-card">
                  <div className="chart-title">📈 Revenue & Orders Trend</div>
                  <div className="chart-subtitle">Last 6 months performance (MongoDB aggregation)</div>
                  <ResponsiveContainer width="100%" height={260}>
                    <AreaChart data={salesData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="month" fontSize={12} />
                      <YAxis fontSize={12} />
                      <Tooltip formatter={(val, name) => [name === "revenue" ? `$${val}` : val, name === "revenue" ? "Revenue" : "Orders"]} />
                      <Legend />
                      <Area type="monotone" dataKey="revenue" stroke="var(--primary)" fill="rgba(255,107,0,0.1)" strokeWidth={2} name="revenue" />
                      <Area type="monotone" dataKey="orders" stroke="var(--info)" fill="rgba(59,130,246,0.1)" strokeWidth={2} name="orders" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="chart-card">
                  <div className="chart-title">🥧 Sales by Category</div>
                  <div className="chart-subtitle">AI-powered category analysis</div>
                  <ResponsiveContainer width="100%" height={260}>
                    <PieChart>
                      <Pie data={categoryData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={({ name, value }) => `${name} ${value}%`} labelLine={false} fontSize={10}>
                        {categoryData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                      </Pie>
                      <Tooltip formatter={(val) => `${val}%`} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Best Selling Products */}
              <div className="chart-card">
                <div className="chart-title">🏆 Best Selling Products (AI Trending Score)</div>
                <div className="chart-subtitle">Ranked by our proprietary Trending Score algorithm</div>
                <table className="data-table" style={{ marginTop: 16 }}>
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Rating</th>
                      <th>Trending Score</th>
                      <th>Stock</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...allProducts].sort((a, b) => b.trendingScore - a.trendingScore).slice(0, 5).map((p) => (
                      <tr key={p.id}>
                        <td>
                          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <img src={p.images[0]} alt="" style={{ width: 40, height: 40, borderRadius: 8, objectFit: "cover" }}
                              onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=60&q=60"; }} />
                            <span style={{ fontWeight: 600, fontSize: "0.875rem" }}>{p.name.slice(0, 30)}...</span>
                          </div>
                        </td>
                        <td><span style={{ textTransform: "capitalize" }}>{p.category}</span></td>
                        <td style={{ fontWeight: 700 }}>${p.price}</td>
                        <td>⭐ {p.rating}</td>
                        <td>
                          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <div className="progress-bar" style={{ width: 80 }}>
                              <div className="progress-fill" style={{ width: `${p.trendingScore}%`, background: "var(--primary)" }} />
                            </div>
                            <span style={{ fontWeight: 700, color: "var(--primary)" }}>{p.trendingScore}</span>
                          </div>
                        </td>
                        <td>
                          <span style={{ color: p.countInStock > 10 ? "var(--success)" : "var(--warning)", fontWeight: 600 }}>
                            {p.countInStock}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ORDERS TAB */}
          {activeTab === "orders" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <h2 style={{ fontWeight: 800 }}>All Orders ({orders.length})</h2>
                <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>🤖 AI fraud monitoring active on all transactions</div>
              </div>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Tracking</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => {
                    const user = users.find((u) => u.id === order.userId);
                    return (
                      <tr key={order.id}>
                        <td>
                          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <strong style={{ fontFamily: "monospace" }}>{order.id}</strong>
                            {order.isFlagged && <span title="AI Fraud Flag" style={{ color: "var(--danger)" }}>🚨</span>}
                          </div>
                        </td>
                        <td>{user?.name || "Unknown"}</td>
                        <td>{order.items.length} item(s)</td>
                        <td style={{ fontWeight: 700, color: "var(--danger)" }}>${order.total.toFixed(2)}</td>
                        <td style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{order.date}</td>
                        <td>
                          {editingOrder === order.id ? (
                            <select
                              defaultValue={order.status}
                              onChange={(e) => {
                                updateOrderStatus(order.id, e.target.value as any);
                                setEditingOrder(null);
                                addNotification(`Order ${order.id} updated to ${e.target.value}`, "success");
                              }}
                              style={{ border: "1px solid #e5e7eb", borderRadius: 6, padding: "4px 8px", fontSize: "0.8rem" }}
                            >
                              {["pending", "paid", "shipped", "delivered"].map((s) => (
                                <option key={s} value={s}>{s}</option>
                              ))}
                            </select>
                          ) : (
                            <span className={`order-status ${statusColors[order.status]}`}>
                              {order.status}
                            </span>
                          )}
                        </td>
                        <td style={{ fontSize: "0.75rem", fontFamily: "monospace", color: "var(--info)" }}>{order.trackingNumber}</td>
                        <td>
                          <div style={{ display: "flex", gap: 6 }}>
                            <button onClick={() => setEditingOrder(editingOrder === order.id ? null : order.id)}
                              style={{ background: "var(--info)", color: "white", border: "none", borderRadius: 6, padding: "4px 8px", cursor: "pointer", fontSize: "0.75rem", display: "flex", alignItems: "center", gap: 4 }}>
                              <Edit2 size={12} /> Edit
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* PRODUCTS TAB */}
          {activeTab === "products" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <h2 style={{ fontWeight: 800 }}>Product Catalogue ({allProducts.length})</h2>
                <button className="btn-primary" style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <Plus size={16} /> Add Product
                </button>
              </div>
              <div className="ai-rec-card" style={{ marginBottom: 20 }}>
                <span className="ai-rec-icon">🤖</span>
                <span><strong>AI Product Tagging:</strong> All products are automatically tagged by our NLP model analyzing product descriptions. Tags improve search relevance by 40% and recommendation accuracy by 25%.</span>
              </div>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Brand</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Rating</th>
                    <th>Trending</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {allProducts.map((p) => (
                    <tr key={p.id}>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <img src={p.images[0]} alt="" style={{ width: 44, height: 44, borderRadius: 8, objectFit: "cover", border: "1px solid #e5e7eb" }}
                            onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=60&q=60"; }} />
                          <div>
                            <div style={{ fontWeight: 600, fontSize: "0.85rem", maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</div>
                            <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>#{p.id}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ textTransform: "capitalize", fontSize: "0.85rem" }}>{p.category}</td>
                      <td style={{ fontSize: "0.85rem" }}>{p.brand}</td>
                      <td>
                        <div style={{ fontWeight: 700, color: "var(--danger)" }}>${p.price}</div>
                        <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", textDecoration: "line-through" }}>${p.originalPrice}</div>
                      </td>
                      <td>
                        <span style={{ fontWeight: 600, color: p.countInStock <= 5 ? "var(--danger)" : p.countInStock <= 20 ? "var(--warning)" : "var(--success)" }}>
                          {p.countInStock}
                        </span>
                      </td>
                      <td>⭐ {p.rating}</td>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                          <div className="trending-bar" style={{ width: 60 }}>
                            <div className="trending-fill" style={{ width: `${p.trendingScore}%` }} />
                          </div>
                          <span style={{ fontSize: "0.8rem", fontWeight: 700 }}>{p.trendingScore}</span>
                        </div>
                      </td>
                      <td>
                        <div style={{ display: "flex", gap: 4 }}>
                          <button style={{ background: "#EFF6FF", border: "none", borderRadius: 6, padding: "5px 8px", cursor: "pointer", color: "var(--info)" }}>
                            <Edit2 size={13} />
                          </button>
                          <button style={{ background: "#FEF2F2", border: "none", borderRadius: 6, padding: "5px 8px", cursor: "pointer", color: "var(--danger)" }}>
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* USERS TAB */}
          {activeTab === "users" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <h2 style={{ fontWeight: 800 }}>Registered Users ({users.length})</h2>
                <div style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Role-based access control (JWT + RBAC)</div>
              </div>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Joined</th>
                    <th>Orders</th>
                    <th>Wishlist</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                          <img src={user.avatar} alt="" style={{ width: 36, height: 36, borderRadius: "50%", border: "2px solid #e5e7eb" }} />
                          <div>
                            <div style={{ fontWeight: 600, fontSize: "0.875rem" }}>{user.name}</div>
                            <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>#{user.id}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ fontSize: "0.875rem" }}>{user.email}</td>
                      <td>
                        <span style={{ background: user.role === "admin" ? "#FEF3C7" : user.role === "moderator" ? "#EDE9FE" : "#DBEAFE", color: user.role === "admin" ? "#D97706" : user.role === "moderator" ? "#7C3AED" : "#2563EB", padding: "3px 10px", borderRadius: 20, fontSize: "0.75rem", fontWeight: 700, textTransform: "capitalize" }}>
                          {user.role}
                        </span>
                      </td>
                      <td style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{user.joinedDate}</td>
                      <td style={{ fontWeight: 700 }}>{orders.filter((o) => o.userId === user.id).length}</td>
                      <td>{user.wishlist.length} items</td>
                      <td>
                        <div style={{ display: "flex", alignItems: "center", gap: 4, color: "var(--success)", fontWeight: 600, fontSize: "0.8rem" }}>
                          <CheckCircle size={13} /> Active
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ANALYTICS TAB */}
          {activeTab === "analytics" && (
            <div>
              <h2 style={{ fontWeight: 800, marginBottom: 24 }}>📊 Analytics & AI Insights</h2>

              <div className="ai-rec-card" style={{ marginBottom: 24 }}>
                <span className="ai-rec-icon">🤖</span>
                <span><strong>AI Analytics:</strong> Data aggregated using MongoDB aggregation pipeline. Real-time metrics powered by collaborative filtering + trending score algorithms. KPIs: +25% conversion, &lt;5min support response, -30% fraud loss.</span>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, marginBottom: 24 }}>
                <div className="chart-card">
                  <div className="chart-title">📊 Monthly Revenue Bar Chart</div>
                  <div className="chart-subtitle">Revenue comparison (last 6 months)</div>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={salesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" fontSize={12} />
                      <YAxis fontSize={12} />
                      <Tooltip formatter={(val) => [`$${val}`, "Revenue"]} />
                      <Bar dataKey="revenue" fill="var(--primary)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="chart-card">
                  <div className="chart-title">📦 Order Volume Trend</div>
                  <div className="chart-subtitle">Monthly order count analysis</div>
                  <ResponsiveContainer width="100%" height={250}>
                    <AreaChart data={salesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" fontSize={12} />
                      <YAxis fontSize={12} />
                      <Tooltip />
                      <Area type="monotone" dataKey="orders" stroke="#3B82F6" fill="rgba(59,130,246,0.15)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* KPI Metrics */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20 }}>
                {[
                  { title: "Conversion Rate", value: "4.73%", target: "5%", progress: 94, color: "var(--success)", icon: "🎯", desc: "+25% vs baseline" },
                  { title: "Support Response Time", value: "4.2 min", target: "<5 min", progress: 84, color: "var(--info)", icon: "⚡", desc: "AI chatbot handling 78% of queries" },
                  { title: "Fraud Loss Reduction", value: "31.2%", target: "30%", progress: 100, color: "var(--primary)", icon: "🛡️", desc: "ML model flagging 98% accurately" },
                ].map((kpi) => (
                  <div key={kpi.title} className="stat-card" style={{ border: `2px solid ${kpi.color}20` }}>
                    <div style={{ fontSize: "2rem", marginBottom: 8 }}>{kpi.icon}</div>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 700, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4 }}>{kpi.title}</div>
                    <div style={{ fontSize: "2rem", fontWeight: 900, color: kpi.color, marginBottom: 4 }}>{kpi.value}</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: 12 }}>Target: {kpi.target} | {kpi.desc}</div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${kpi.progress}%`, background: kpi.color }} />
                    </div>
                    <div style={{ fontSize: "0.7rem", color: kpi.color, fontWeight: 700, marginTop: 4 }}>{kpi.progress}% of target</div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
