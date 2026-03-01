import { Heart, ShoppingCart, Trash2, ArrowLeft } from "lucide-react";
import { products } from "../data/products";
import { useStore } from "../store/useStore";

interface WishlistPageProps {
  onNavigate: (page: string, id?: string) => void;
}

export function WishlistPage({ onNavigate }: WishlistPageProps) {
  const { wishlist, toggleWishlist, addToCart, isLoggedIn, addNotification } = useStore();

  if (!isLoggedIn) {
    return (
      <div className="empty-state" style={{ paddingTop: 80 }}>
        <div className="empty-state-icon">🔒</div>
        <h3>Please Login</h3>
        <p>Sign in to view your wishlist</p>
        <button className="btn-primary" style={{ marginTop: 16 }} onClick={() => onNavigate("home")}>Go Home</button>
      </div>
    );
  }

  const wishedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="page-container" style={{ paddingTop: 24, paddingBottom: 60 }}>
      <button onClick={() => onNavigate("home")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, color: "var(--info)", fontWeight: 600, marginBottom: 20 }}>
        <ArrowLeft size={18} /> Back to Home
      </button>

      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
        <Heart size={28} style={{ color: "var(--danger)" }} />
        <h1 style={{ fontSize: "1.8rem", fontWeight: 900 }}>My Wishlist</h1>
        <span style={{ background: "var(--danger)", color: "white", borderRadius: 20, padding: "4px 12px", fontSize: "0.85rem", fontWeight: 700 }}>{wishedProducts.length}</span>
      </div>

      {wishedProducts.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">💔</div>
          <h3>Your wishlist is empty</h3>
          <p>Save items you love by clicking the heart icon on any product</p>
          <button className="btn-primary" style={{ marginTop: 16 }} onClick={() => onNavigate("products")}>Browse Products</button>
        </div>
      ) : (
        <>
          <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 16 }}>
            <button
              onClick={() => {
                wishedProducts.forEach((p) => addToCart(p));
                addNotification(`Added all ${wishedProducts.length} items to cart! 🛒`, "success");
              }}
              className="btn-primary"
              style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <ShoppingCart size={16} /> Add All to Cart
            </button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
            {wishedProducts.map((product) => (
              <div key={product.id} style={{ background: "white", borderRadius: 16, border: "1px solid #e5e7eb", boxShadow: "var(--card-shadow)", overflow: "hidden", transition: "all 0.2s" }}
                onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "var(--card-shadow-hover)"; e.currentTarget.style.transform = "translateY(-3px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "var(--card-shadow)"; e.currentTarget.style.transform = "translateY(0)"; }}>
                <div style={{ position: "relative", cursor: "pointer" }} onClick={() => onNavigate("product", product.id)}>
                  <img src={product.images[0]} alt={product.name} style={{ width: "100%", height: 200, objectFit: "cover" }}
                    onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&q=60"; }} />
                  {product.discount > 0 && (
                    <span className="discount-badge">-{product.discount}%</span>
                  )}
                </div>
                <div style={{ padding: 16 }}>
                  <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontWeight: 600, textTransform: "uppercase", marginBottom: 4 }}>{product.brand}</div>
                  <div style={{ fontWeight: 700, fontSize: "0.95rem", marginBottom: 8, cursor: "pointer", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}
                    onClick={() => onNavigate("product", product.id)}>
                    {product.name}
                  </div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 8, marginBottom: 14 }}>
                    <span style={{ fontSize: "1.2rem", fontWeight: 800, color: "var(--danger)" }}>${product.price.toFixed(2)}</span>
                    <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", textDecoration: "line-through" }}>${product.originalPrice.toFixed(2)}</span>
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button
                      onClick={() => { addToCart(product); addNotification(`"${product.name}" added to cart! 🛒`, "success"); }}
                      style={{ flex: 1, background: "var(--accent)", color: "var(--secondary)", border: "none", borderRadius: 8, padding: "10px", fontWeight: 700, fontSize: "0.875rem", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                      <ShoppingCart size={16} /> Add to Cart
                    </button>
                    <button
                      onClick={() => { toggleWishlist(product.id); addNotification("Removed from wishlist", "info"); }}
                      style={{ background: "#FEF2F2", border: "1px solid #FECACA", borderRadius: 8, padding: "10px 12px", cursor: "pointer", color: "var(--danger)", display: "flex", alignItems: "center" }}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
