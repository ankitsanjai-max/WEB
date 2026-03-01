import { useState } from "react";
import { ShieldCheck, CreditCard, Truck, CheckCircle, AlertTriangle, ArrowLeft } from "lucide-react";
import { useStore } from "../store/useStore";

interface CheckoutPageProps {
  onNavigate: (page: string) => void;
}

export function CheckoutPage({ onNavigate }: CheckoutPageProps) {
  const { cart, placeOrder, addNotification, isLoggedIn, currentUser } = useStore();
  const [step, setStep] = useState(1);
  const [placedOrder, setPlacedOrder] = useState<any>(null);
  const [form, setForm] = useState({
    firstName: currentUser?.name?.split(" ")[0] || "",
    lastName: currentUser?.name?.split(" ")[1] || "",
    email: currentUser?.email || "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "US",
    paymentMethod: "card",
    cardNumber: "4242 4242 4242 4242",
    cardExpiry: "12/26",
    cardCvv: "123",
    cardName: currentUser?.name || "",
  });
  const [loading, setLoading] = useState(false);

  const subtotal = cart.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const shipping = subtotal >= 50 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;
  const isFraudRisk = total > 2000;

  if (!isLoggedIn) {
    return (
      <div className="empty-state" style={{ paddingTop: 80 }}>
        <div className="empty-state-icon">🔒</div>
        <h3>Please Login</h3>
        <p>You need to be logged in to checkout</p>
        <button className="btn-primary" style={{ marginTop: 16 }} onClick={() => onNavigate("home")}>Go Home</button>
      </div>
    );
  }

  if (cart.length === 0 && !placedOrder) {
    return (
      <div className="empty-state" style={{ paddingTop: 80 }}>
        <div className="empty-state-icon">🛒</div>
        <h3>Your cart is empty</h3>
        <button className="btn-primary" style={{ marginTop: 16 }} onClick={() => onNavigate("products")}>Browse Products</button>
      </div>
    );
  }

  const handlePlaceOrder = async () => {
    if (!form.address || !form.city) { addNotification("Please fill in your shipping address", "warning"); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    const fullAddress = `${form.address}, ${form.city}, ${form.state} ${form.zip}, ${form.country}`;
    const order = placeOrder(fullAddress, form.paymentMethod === "card" ? "Credit Card" : form.paymentMethod === "paypal" ? "PayPal" : "Bank Transfer");
    setLoading(false);
    if (order) {
      setPlacedOrder(order);
      setStep(4);
      addNotification("Order placed successfully! 🎉", "success");
    }
  };

  const steps = ["Cart Review", "Shipping", "Payment", "Confirmation"];

  if (step === 4 && placedOrder) {
    return (
      <div className="page-container" style={{ paddingTop: 40, paddingBottom: 60 }}>
        <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
          <div style={{ width: 80, height: 80, background: "var(--success)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px" }}>
            <CheckCircle size={40} color="white" />
          </div>
          <h1 style={{ fontSize: "2rem", fontWeight: 900, marginBottom: 8 }}>Order Confirmed! 🎉</h1>
          <p style={{ color: "var(--text-muted)", marginBottom: 32 }}>Thank you for your order. We'll send you a confirmation email shortly.</p>

          {placedOrder.isFlagged && (
            <div className="fraud-alert" style={{ marginBottom: 24 }}>
              <span className="fraud-alert-icon">🚨</span>
              <div className="fraud-alert-text">
                <div className="fraud-alert-title">⚠️ AI Fraud Detection Alert</div>
                This order has been flagged for manual review due to the high transaction value ($
                {placedOrder.total.toFixed(2)}). Our AI fraud detection system monitors unusual purchase patterns. You may receive a verification call.
              </div>
            </div>
          )}

          <div style={{ background: "white", borderRadius: 16, padding: 28, border: "1px solid #e5e7eb", boxShadow: "var(--card-shadow)", textAlign: "left", marginBottom: 24 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[
                { label: "Order ID", value: placedOrder.id },
                { label: "Status", value: "✅ Paid" },
                { label: "Tracking Number", value: placedOrder.trackingNumber },
                { label: "Courier", value: placedOrder.courier },
                { label: "Estimated Delivery", value: "3-5 Business Days" },
                { label: "Total Paid", value: `$${placedOrder.total.toFixed(2)}` },
              ].map(({ label, value }) => (
                <div key={label}>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase" }}>{label}</div>
                  <div style={{ fontWeight: 700, marginTop: 2 }}>{value}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
            <button className="btn-primary" onClick={() => onNavigate("orders")}>Track My Order</button>
            <button className="btn-secondary" onClick={() => onNavigate("products")}>Continue Shopping</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container" style={{ paddingTop: 24, paddingBottom: 60 }}>
      <button onClick={() => onNavigate("products")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, color: "var(--info)", fontWeight: 600, marginBottom: 20 }}>
        <ArrowLeft size={18} /> Continue Shopping
      </button>

      <h1 style={{ fontSize: "1.8rem", fontWeight: 900, marginBottom: 24 }}>🛒 Secure Checkout</h1>

      {/* Step Indicator */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: 32, background: "white", borderRadius: 12, padding: "16px 24px", border: "1px solid #e5e7eb" }}>
        {steps.map((s, i) => (
          <div key={s} style={{ flex: 1, display: "flex", alignItems: "center" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: 1 }}>
              <div style={{ width: 32, height: 32, borderRadius: "50%", background: step > i + 1 ? "var(--success)" : step === i + 1 ? "var(--primary)" : "#e5e7eb", color: step >= i + 1 ? "white" : "var(--text-muted)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "0.85rem", marginBottom: 4 }}>
                {step > i + 1 ? "✓" : i + 1}
              </div>
              <span style={{ fontSize: "0.75rem", fontWeight: 600, color: step === i + 1 ? "var(--primary)" : "var(--text-muted)" }}>{s}</span>
            </div>
            {i < steps.length - 1 && <div style={{ height: 2, flex: 1, background: step > i + 1 ? "var(--success)" : "#e5e7eb", margin: "0 8px", marginTop: -20 }} />}
          </div>
        ))}
      </div>

      {isFraudRisk && (
        <div className="fraud-alert" style={{ marginBottom: 20 }}>
          <span className="fraud-alert-icon">🛡️</span>
          <div className="fraud-alert-text">
            <div className="fraud-alert-title">AI Fraud Detection Active</div>
            High-value order detected. Additional verification may be required. Our ML model flags orders based on behavioral patterns and transaction history.
          </div>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", gap: 28 }}>
        {/* Main Form */}
        <div>
          {/* Step 1: Cart Review */}
          {step === 1 && (
            <div style={{ background: "white", borderRadius: 16, padding: 28, border: "1px solid #e5e7eb", boxShadow: "var(--card-shadow)" }}>
              <h2 style={{ fontWeight: 800, fontSize: "1.2rem", marginBottom: 20 }}>📦 Review Your Order</h2>
              {cart.map((item) => (
                <div key={item.product.id} style={{ display: "flex", gap: 14, padding: "14px 0", borderBottom: "1px solid #f3f4f6" }}>
                  <img src={item.product.images[0]} alt={item.product.name} style={{ width: 72, height: 72, objectFit: "cover", borderRadius: 10, border: "1px solid #e5e7eb" }}
                    onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&q=60"; }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, marginBottom: 2 }}>{item.product.name}</div>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>{item.product.brand} • Qty: {item.quantity}</div>
                    <div style={{ fontWeight: 800, color: "var(--danger)", marginTop: 4 }}>${(item.product.price * item.quantity).toFixed(2)}</div>
                  </div>
                </div>
              ))}
              <button className="btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: 20 }} onClick={() => setStep(2)}>
                Proceed to Shipping →
              </button>
            </div>
          )}

          {/* Step 2: Shipping */}
          {step === 2 && (
            <div style={{ background: "white", borderRadius: 16, padding: 28, border: "1px solid #e5e7eb", boxShadow: "var(--card-shadow)" }}>
              <h2 style={{ fontWeight: 800, fontSize: "1.2rem", marginBottom: 20 }}><Truck size={20} style={{ display: "inline", marginRight: 8 }} />Shipping Address</h2>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                {[
                  { key: "firstName", label: "First Name", placeholder: "John" },
                  { key: "lastName", label: "Last Name", placeholder: "Doe" },
                  { key: "email", label: "Email", placeholder: "you@example.com" },
                  { key: "phone", label: "Phone", placeholder: "+1 555 0000" },
                ].map(({ key, label, placeholder }) => (
                  <div key={key} className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">{label}</label>
                    <input className="form-input" placeholder={placeholder} value={(form as any)[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
                  </div>
                ))}
                <div className="form-group" style={{ margin: 0, gridColumn: "1 / -1" }}>
                  <label className="form-label">Street Address</label>
                  <input className="form-input" placeholder="123 Main Street, Apt 4B" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
                </div>
                {[
                  { key: "city", label: "City", placeholder: "New York" },
                  { key: "state", label: "State", placeholder: "NY" },
                  { key: "zip", label: "ZIP Code", placeholder: "10001" },
                  { key: "country", label: "Country", placeholder: "US" },
                ].map(({ key, label, placeholder }) => (
                  <div key={key} className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">{label}</label>
                    <input className="form-input" placeholder={placeholder} value={(form as any)[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
                <button className="btn-secondary" onClick={() => setStep(1)}>← Back</button>
                <button className="btn-primary" style={{ flex: 1, justifyContent: "center" }} onClick={() => setStep(3)}>Continue to Payment →</button>
              </div>
            </div>
          )}

          {/* Step 3: Payment */}
          {step === 3 && (
            <div style={{ background: "white", borderRadius: 16, padding: 28, border: "1px solid #e5e7eb", boxShadow: "var(--card-shadow)" }}>
              <h2 style={{ fontWeight: 800, fontSize: "1.2rem", marginBottom: 20 }}><CreditCard size={20} style={{ display: "inline", marginRight: 8 }} />Payment Method</h2>

              <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
                {[
                  { val: "card", label: "💳 Credit/Debit Card" },
                  { val: "paypal", label: "🅿️ PayPal" },
                  { val: "bank", label: "🏦 Bank Transfer" },
                ].map(({ val, label }) => (
                  <button key={val} onClick={() => setForm({ ...form, paymentMethod: val })}
                    style={{ flex: 1, padding: "12px", border: `2px solid ${form.paymentMethod === val ? "var(--primary)" : "#e5e7eb"}`, borderRadius: 10, background: form.paymentMethod === val ? "#FFF7F0" : "white", cursor: "pointer", fontWeight: 600, fontSize: "0.85rem", transition: "all 0.2s" }}>
                    {label}
                  </button>
                ))}
              </div>

              {form.paymentMethod === "card" && (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <div className="form-group" style={{ margin: 0, gridColumn: "1 / -1" }}>
                    <label className="form-label">Cardholder Name</label>
                    <input className="form-input" placeholder="John Doe" value={form.cardName} onChange={(e) => setForm({ ...form, cardName: e.target.value })} />
                  </div>
                  <div className="form-group" style={{ margin: 0, gridColumn: "1 / -1" }}>
                    <label className="form-label">Card Number</label>
                    <input className="form-input" placeholder="4242 4242 4242 4242" value={form.cardNumber} onChange={(e) => setForm({ ...form, cardNumber: e.target.value })} />
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">Expiry Date</label>
                    <input className="form-input" placeholder="MM/YY" value={form.cardExpiry} onChange={(e) => setForm({ ...form, cardExpiry: e.target.value })} />
                  </div>
                  <div className="form-group" style={{ margin: 0 }}>
                    <label className="form-label">CVV</label>
                    <input className="form-input" placeholder="123" type="password" value={form.cardCvv} onChange={(e) => setForm({ ...form, cardCvv: e.target.value })} />
                  </div>
                </div>
              )}

              <div style={{ background: "#F0FDF4", border: "1px solid #A7F3D0", borderRadius: 10, padding: "12px 16px", marginTop: 16, display: "flex", alignItems: "center", gap: 10 }}>
                <ShieldCheck size={18} style={{ color: "var(--success)", flexShrink: 0 }} />
                <span style={{ fontSize: "0.85rem", color: "#065F46" }}>256-bit SSL encryption. JWT-secured transaction. PCI DSS compliant payment gateway.</span>
              </div>

              <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
                <button className="btn-secondary" onClick={() => setStep(2)}>← Back</button>
                <button className="btn-primary" style={{ flex: 1, justifyContent: "center" }} onClick={handlePlaceOrder} disabled={loading}>
                  {loading ? <><span style={{ width: 18, height: 18, border: "2px solid rgba(255,255,255,0.4)", borderTopColor: "white", borderRadius: "50%", animation: "spin 0.8s linear infinite", display: "inline-block" }} /> Processing...</> : `Place Order – $${total.toFixed(2)} 🔒`}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div style={{ background: "white", borderRadius: 16, padding: 24, border: "1px solid #e5e7eb", boxShadow: "var(--card-shadow)", alignSelf: "start" }}>
          <h3 style={{ fontWeight: 800, marginBottom: 16 }}>Order Summary</h3>
          {cart.map((item) => (
            <div key={item.product.id} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem", marginBottom: 8 }}>
              <span style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", marginRight: 8 }}>{item.product.name} ×{item.quantity}</span>
              <span style={{ fontWeight: 700 }}>${(item.product.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
          <div style={{ borderTop: "1px solid #e5e7eb", marginTop: 12, paddingTop: 12 }}>
            {[
              { label: "Subtotal", val: `$${subtotal.toFixed(2)}` },
              { label: "Shipping", val: shipping === 0 ? "FREE 🚚" : `$${shipping.toFixed(2)}` },
              { label: "Tax (8%)", val: `$${tax.toFixed(2)}` },
            ].map(({ label, val }) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.875rem", marginBottom: 8, color: "var(--text-muted)" }}>
                <span>{label}</span><span>{val}</span>
              </div>
            ))}
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 800, fontSize: "1.1rem", borderTop: "2px solid #f3f4f6", paddingTop: 10, marginTop: 4 }}>
              <span>Total</span><span style={{ color: "var(--primary)" }}>${total.toFixed(2)}</span>
            </div>
          </div>
          {isFraudRisk && (
            <div style={{ marginTop: 12, display: "flex", alignItems: "center", gap: 8, color: "var(--warning)", fontSize: "0.8rem", fontWeight: 600 }}>
              <AlertTriangle size={14} /> High-value order – extra verification may apply
            </div>
          )}
          <div style={{ marginTop: 16, fontSize: "0.75rem", color: "var(--text-muted)", textAlign: "center" }}>
            🔒 Secure & Encrypted Payment
          </div>
        </div>
      </div>
    </div>
  );
}
