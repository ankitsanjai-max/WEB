import { Heart, ShoppingCart, Zap, TrendingUp } from "lucide-react";
import { Product } from "../data/products";
import { useStore } from "../store/useStore";

interface ProductCardProps {
  product: Product;
  onNavigate: (page: string, id?: string) => void;
}

export function ProductCard({ product, onNavigate }: ProductCardProps) {
  const { addToCart, toggleWishlist, wishlist, addToBrowsingHistory, addNotification, isLoggedIn } = useStore();

  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    addToCart(product);
    addNotification(`"${product.name}" added to cart!`, "success");
  };

  const handleWishlist = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    if (!isLoggedIn) {
      addNotification("Please login to add to wishlist", "warning");
      return;
    }
    toggleWishlist(product.id);
    addNotification(isWishlisted ? "Removed from wishlist" : "Added to wishlist ❤️", isWishlisted ? "info" : "success");
  };

  const handleClick = () => {
    addToBrowsingHistory(product.id);
    onNavigate("product", product.id);
  };

  const renderStars = (rating: number) => {
    return "★".repeat(Math.floor(rating)) + (rating % 1 >= 0.5 ? "½" : "") + "☆".repeat(5 - Math.ceil(rating));
  };

  const savings = product.originalPrice - product.price;

  return (
    <div className="product-card fade-in" onClick={handleClick}>
      <div className="product-card-img-wrap">
        <img
          src={product.images[0]}
          alt={product.name}
          className="product-card-img"
          onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&q=80"; }}
        />
        {product.discount > 0 && (
          <span className="discount-badge">-{product.discount}%</span>
        )}
        <span className="ai-badge">
          <Zap size={10} /> AI Tagged
        </span>
        <button className={`wishlist-btn ${isWishlisted ? "active" : ""}`} onClick={handleWishlist}>
          <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} color={isWishlisted ? "var(--danger)" : "var(--text-muted)"} />
        </button>
      </div>

      <div className="product-card-body">
        <div className="product-brand">{product.brand}</div>
        <div className="product-name">{product.name}</div>

        <div className="star-rating">
          <span className="stars">{renderStars(product.rating)}</span>
          <span style={{ color: "var(--text-dark)", fontSize: "0.85rem", fontWeight: 600 }}>{product.rating}</span>
          <span className="review-count">({product.reviewCount.toLocaleString()})</span>
        </div>

        <div className="price-row">
          <span className="price-current">${product.price.toFixed(2)}</span>
          <span className="price-original">${product.originalPrice.toFixed(2)}</span>
          <span className="price-save">Save ${savings.toFixed(2)}</span>
        </div>

        {/* AI Trending Score */}
        <div className="trending-bar-wrap">
          <div className="trending-label">
            <span style={{ display: "flex", alignItems: "center", gap: 3 }}>
              <TrendingUp size={10} style={{ color: "var(--primary)" }} /> AI Score
            </span>
            <span>{product.trendingScore}/100</span>
          </div>
          <div className="trending-bar">
            <div className="trending-fill" style={{ width: `${product.trendingScore}%` }} />
          </div>
        </div>

        {product.countInStock <= 5 && product.countInStock > 0 && (
          <div style={{ color: "var(--danger)", fontSize: "0.75rem", fontWeight: 600, marginTop: 6 }}>
            ⚡ Only {product.countInStock} left!
          </div>
        )}

        {product.countInStock === 0 && (
          <div style={{ color: "var(--text-muted)", fontSize: "0.75rem", fontWeight: 600, marginTop: 6 }}>
            ❌ Out of Stock
          </div>
        )}

        <button
          className="btn-add-cart"
          onClick={handleAddToCart}
          disabled={product.countInStock === 0}
          style={{ marginTop: 12 }}
        >
          <ShoppingCart size={16} />
          {product.countInStock === 0 ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
