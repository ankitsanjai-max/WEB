import { X, ShoppingCart, Trash2, ShieldCheck, Truck, ArrowRight } from "lucide-react";
import { useStore } from "../store/useStore";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: string) => void;
}

export function CartDrawer({ isOpen, onClose, onNavigate }: CartDrawerProps) {
  const { cart, removeFromCart, updateQuantity, isLoggedIn } = useStore();

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal >= 50 ? 0 : 9.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  if (!isOpen) return null;

  const handleCheckout = () => {
    onClose();
    onNavigate(isLoggedIn ? "checkout" : "auth");
  };

  return (
    <>
      <div className="cart-overlay" onClick={onClose} />
      <div className="cart-drawer fade-in">
        <div className="cart-header">
          <div className="cart-title">
            <ShoppingCart size={20} />
            Shopping Cart
            {cart.length > 0 && (
              <span style={{ background: "var(--primary)", borderRadius: 20, padding: "2px 10px", fontSize: "0.75rem" }}>
                {cart.reduce((s, i) => s + i.quantity, 0)} items
              </span>
            )}
          </div>
          <button className="cart-close-btn" onClick={onClose}>
            <X size={22} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">🛒</div>
            <h3>Your cart is empty</h3>
            <p>Add items to your cart to proceed with checkout</p>
            <button className="btn-primary" style={{ marginTop: 20 }} onClick={() => { onClose(); onNavigate("products"); }}>
              Browse Products
            </button>
          </div>
        ) : (
          <>
            <div className="cart-body">
              {/* Free shipping progress */}
              {subtotal < 50 && (
                <div style={{ background: "linear-gradient(135deg, #f0fdf4, #dcfce7)", border: "1px solid #bbf7d0", borderRadius: 10, padding: "12px 14px", marginBottom: 16 }}>
                  <div style={{ fontSize: "0.8rem", color: "#166534", fontWeight: 600, marginBottom: 6 }}>
                    🚚 Add ${(50 - subtotal).toFixed(2)} more for FREE shipping!
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${(subtotal / 50) * 100}%`, background: "var(--success)" }} />
                  </div>
                </div>
              )}
              {subtotal >= 50 && (
                <div style={{ background: "#D1FAE5", border: "1px solid #A7F3D0", borderRadius: 10, padding: "10px 14px", marginBottom: 16, fontSize: "0.85rem", color: "#065F46", fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>
                  <Truck size={16} /> 🎉 You qualify for FREE shipping!
                </div>
              )}

              {cart.map((item) => (
                <div key={item.product.id} className="cart-item">
                  <img src={item.product.images[0]} alt={item.product.name} className="cart-item-img"
                    onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&q=80"; }} />
                  <div className="cart-item-details">
                    <div className="cart-item-name">{item.product.name}</div>
                    <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginBottom: 6 }}>{item.product.brand}</div>
                    <div className="cart-item-price">${(item.product.price * item.quantity).toFixed(2)}</div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div className="qty-control">
                        <button className="qty-btn" onClick={() => updateQuantity(item.product.id, item.quantity - 1)}>−</button>
                        <span className="qty-value">{item.quantity}</span>
                        <button className="qty-btn" onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>+</button>
                      </div>
                      <button className="remove-btn" onClick={() => removeFromCart(item.product.id)}>
                        <Trash2 size={14} /> Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div className="cart-total-row">
                <span>Subtotal ({cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="cart-total-row">
                <span>Shipping</span>
                <span style={{ color: shipping === 0 ? "var(--success)" : undefined }}>
                  {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="cart-total-row">
                <span>Estimated Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="cart-grand-total">
                <span>Order Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <button className="btn-checkout" onClick={handleCheckout}>
                Proceed to Checkout <ArrowRight size={18} />
              </button>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6, marginTop: 12, color: "var(--text-muted)", fontSize: "0.75rem" }}>
                <ShieldCheck size={14} style={{ color: "var(--success)" }} />
                Secure checkout • SSL Encrypted
              </div>

              <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 12 }}>
                {["💳", "🅿️", "🍎", "🏦"].map((icon, i) => (
                  <span key={i} style={{ fontSize: "1.3rem" }}>{icon}</span>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
