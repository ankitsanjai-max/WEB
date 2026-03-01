import { Package, Truck, CheckCircle, Clock, AlertTriangle, ArrowLeft } from "lucide-react";
import { useStore } from "../store/useStore";

interface OrdersPageProps {
  onNavigate: (page: string) => void;
}

export function OrdersPage({ onNavigate }: OrdersPageProps) {
  const { orders, currentUser, isLoggedIn } = useStore();

  if (!isLoggedIn) {
    return (
      <div className="empty-state" style={{ paddingTop: 80 }}>
        <div className="empty-state-icon">🔒</div>
        <h3>Please Login</h3>
        <p>Sign in to view your orders</p>
        <button className="btn-primary" style={{ marginTop: 16 }} onClick={() => onNavigate("home")}>Go Home</button>
      </div>
    );
  }

  const myOrders = currentUser?.role === "admin"
    ? orders
    : orders.filter((o) => o.userId === currentUser?.id);

  const statusConfig: Record<string, { label: string; color: string; icon: any; cls: string }> = {
    pending: { label: "Pending", color: "#D97706", icon: Clock, cls: "status-pending" },
    paid: { label: "Paid", color: "#2563EB", icon: CheckCircle, cls: "status-paid" },
    shipped: { label: "Shipped", color: "#7C3AED", icon: Truck, cls: "status-shipped" },
    delivered: { label: "Delivered", color: "#059669", icon: CheckCircle, cls: "status-delivered" },
  };

  const steps = ["pending", "paid", "shipped", "delivered"];

  return (
    <div className="page-container" style={{ paddingTop: 24, paddingBottom: 60 }}>
      <button onClick={() => onNavigate("home")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, color: "var(--info)", fontWeight: 600, marginBottom: 20 }}>
        <ArrowLeft size={18} /> Back to Home
      </button>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
        <h1 style={{ fontSize: "1.8rem", fontWeight: 900 }}>📦 My Orders</h1>
        <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{myOrders.length} order(s) found</span>
      </div>

      {myOrders.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📭</div>
          <h3>No orders yet</h3>
          <p>Start shopping to see your orders here</p>
          <button className="btn-primary" style={{ marginTop: 16 }} onClick={() => onNavigate("products")}>Browse Products</button>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {myOrders.map((order) => {
            const status = statusConfig[order.status] || statusConfig.pending;
            const StatusIcon = status.icon;
            const currentStep = steps.indexOf(order.status);

            return (
              <div key={order.id} style={{ background: "white", borderRadius: 16, border: "1px solid #e5e7eb", boxShadow: "var(--card-shadow)", overflow: "hidden" }}>
                {/* Order Header */}
                <div style={{ padding: "16px 24px", borderBottom: "1px solid #f3f4f6", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, background: "#fafafa" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase" }}>Order ID</div>
                      <div style={{ fontWeight: 800, fontFamily: "monospace", color: "var(--text-dark)" }}>{order.id}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase" }}>Date</div>
                      <div style={{ fontWeight: 600, fontSize: "0.875rem" }}>{order.date}</div>
                    </div>
                    <div>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase" }}>Total</div>
                      <div style={{ fontWeight: 800, color: "var(--danger)", fontSize: "1.1rem" }}>${order.total.toFixed(2)}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    {order.isFlagged && (
                      <div style={{ display: "flex", alignItems: "center", gap: 4, color: "var(--danger)", fontWeight: 600, fontSize: "0.8rem" }}>
                        <AlertTriangle size={14} /> AI Flagged
                      </div>
                    )}
                    <span className={`order-status ${status.cls}`}>
                      <StatusIcon size={12} /> {status.label}
                    </span>
                  </div>
                </div>

                {/* Order Progress Tracker */}
                <div style={{ padding: "20px 24px", borderBottom: "1px solid #f3f4f6" }}>
                  <div style={{ display: "flex", alignItems: "center" }}>
                    {steps.map((step, i) => {
                      const cfg = statusConfig[step];
                      const StepIcon = cfg.icon;
                      const done = currentStep >= i;
                      const active = currentStep === i;
                      return (
                        <div key={step} style={{ display: "flex", alignItems: "center", flex: 1 }}>
                          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                            <div style={{ width: 36, height: 36, borderRadius: "50%", background: done ? "var(--success)" : "#e5e7eb", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.3s", boxShadow: active ? "0 0 0 4px rgba(16,185,129,0.2)" : "none" }}>
                              <StepIcon size={16} color={done ? "white" : "#9ca3af"} />
                            </div>
                            <span style={{ fontSize: "0.7rem", fontWeight: 600, color: done ? "var(--success)" : "var(--text-muted)", textTransform: "capitalize", whiteSpace: "nowrap" }}>{cfg.label}</span>
                          </div>
                          {i < steps.length - 1 && (
                            <div style={{ flex: 1, height: 3, background: currentStep > i ? "var(--success)" : "#e5e7eb", margin: "0 8px", marginBottom: 20, borderRadius: 2, transition: "background 0.3s" }} />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Items + Tracking */}
                <div style={{ padding: "20px 24px", display: "grid", gridTemplateColumns: "1fr auto", gap: 24, alignItems: "start" }}>
                  {/* Items */}
                  <div>
                    <div style={{ fontWeight: 700, marginBottom: 12, fontSize: "0.9rem" }}>Items Ordered</div>
                    {order.items.map((item) => (
                      <div key={item.product.id} style={{ display: "flex", gap: 12, marginBottom: 10 }}>
                        <img src={item.product.images[0]} alt={item.product.name}
                          style={{ width: 52, height: 52, objectFit: "cover", borderRadius: 8, border: "1px solid #e5e7eb" }}
                          onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=80&q=60"; }} />
                        <div>
                          <div style={{ fontWeight: 600, fontSize: "0.875rem" }}>{item.product.name}</div>
                          <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                            {item.product.brand} · Qty: {item.quantity} · ${(item.product.price * item.quantity).toFixed(2)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tracking Info */}
                  <div style={{ background: "#f9fafb", border: "1px solid #e5e7eb", borderRadius: 12, padding: "16px 20px", minWidth: 220 }}>
                    <div style={{ fontWeight: 700, marginBottom: 12, display: "flex", alignItems: "center", gap: 6 }}>
                      <Truck size={16} style={{ color: "var(--info)" }} /> Tracking Info
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                      {[
                        { label: "Tracking #", value: order.trackingNumber },
                        { label: "Courier", value: order.courier },
                        { label: "Payment", value: order.paymentMethod },
                      ].map(({ label, value }) => (
                        <div key={label}>
                          <div style={{ fontSize: "0.7rem", color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase" }}>{label}</div>
                          <div style={{ fontWeight: 700, fontSize: "0.85rem", fontFamily: label === "Tracking #" ? "monospace" : "inherit", color: label === "Tracking #" ? "var(--info)" : "var(--text-dark)" }}>{value}</div>
                        </div>
                      ))}
                    </div>
                    {order.status !== "delivered" && (
                      <button style={{ marginTop: 14, width: "100%", background: "var(--info)", color: "white", border: "none", borderRadius: 8, padding: "8px", fontWeight: 600, fontSize: "0.8rem", cursor: "pointer" }}>
                        Track Package →
                      </button>
                    )}
                    {order.status === "delivered" && (
                      <button style={{ marginTop: 14, width: "100%", background: "var(--success)", color: "white", border: "none", borderRadius: 8, padding: "8px", fontWeight: 600, fontSize: "0.8rem", cursor: "pointer" }}>
                        ✓ Delivered
                      </button>
                    )}
                  </div>
                </div>

                {/* Shipping Address */}
                <div style={{ padding: "0 24px 16px", fontSize: "0.8rem", color: "var(--text-muted)" }}>
                  📍 Shipped to: <strong style={{ color: "var(--text-dark)" }}>{order.address}</strong>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
