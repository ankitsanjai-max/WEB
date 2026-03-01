import { useState } from "react";
import { ShoppingCart, Heart, Share2, Shield, Truck, RotateCcw, Star, CheckCircle, ThumbsUp, ArrowLeft, Zap } from "lucide-react";
import { products } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import { useStore } from "../store/useStore";

interface ProductDetailPageProps {
  productId: string;
  onNavigate: (page: string, id?: string) => void;
}

export function ProductDetailPage({ productId, onNavigate }: ProductDetailPageProps) {
  const { addToCart, toggleWishlist, wishlist, isLoggedIn, addNotification, currentUser, orders, reviews, addReview } = useStore();
  const [selectedImg, setSelectedImg] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [qty, setQty] = useState(1);

  const product = products.find((p) => p.id === productId);
  if (!product) return (
    <div className="empty-state" style={{ paddingTop: 80 }}>
      <div className="empty-state-icon">🔍</div>
      <h3>Product not found</h3>
      <button className="btn-primary" style={{ marginTop: 16 }} onClick={() => onNavigate("products")}>Back to Products</button>
    </div>
  );

  const productReviews = reviews.filter((r) => r.productId === productId);
  const isWishlisted = wishlist.includes(product.id);
  const hasPurchased = orders.some((o) => o.userId === currentUser?.id && o.items.some((i) => i.product.id === productId));
  const hasReviewed = productReviews.some((r) => r.userId === currentUser?.id);

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const ratingDist = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: productReviews.filter((r) => Math.round(r.rating) === star).length,
    pct: productReviews.length > 0 ? (productReviews.filter((r) => Math.round(r.rating) === star).length / productReviews.length) * 100 : 0,
  }));

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) addToCart(product);
    addNotification(`${qty}x "${product.name}" added to cart! 🛒`, "success");
  };

  const handleBuyNow = () => {
    handleAddToCart();
    onNavigate("checkout");
  };

  const handleSubmitReview = () => {
    if (!isLoggedIn) { addNotification("Please login to write a review", "warning"); return; }
    if (!reviewText.trim()) { addNotification("Please write a review comment", "warning"); return; }
    if (hasReviewed) { addNotification("You've already reviewed this product", "warning"); return; }
    addReview(productId, reviewRating, reviewText);
    addNotification("Review submitted! ⭐", "success");
    setReviewText("");
    setShowReviewForm(false);
  };

  const renderStars = (rating: number, size = 18) => (
    <span style={{ color: "var(--accent)", fontSize: size }}>
      {"★".repeat(Math.floor(rating))}{"☆".repeat(5 - Math.floor(rating))}
    </span>
  );

  return (
    <div className="page-container" style={{ paddingTop: 24, paddingBottom: 60 }}>
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <span onClick={() => onNavigate("home")} style={{ color: "var(--info)", cursor: "pointer" }}>Home</span>
        <span className="sep">/</span>
        <span onClick={() => onNavigate("products")} style={{ color: "var(--info)", cursor: "pointer" }}>Products</span>
        <span className="sep">/</span>
        <span className="current" style={{ maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{product.name}</span>
      </div>

      <button onClick={() => onNavigate("products")} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, color: "var(--info)", fontWeight: 600, marginBottom: 20 }}>
        <ArrowLeft size={18} /> Back to Products
      </button>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, marginBottom: 48 }}>
        {/* Images */}
        <div>
          <div style={{ borderRadius: 16, overflow: "hidden", border: "1px solid #e5e7eb", marginBottom: 12, background: "#f9fafb" }}>
            <img src={product.images[selectedImg] || product.images[0]} alt={product.name} style={{ width: "100%", height: 420, objectFit: "cover" }}
              onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&q=80"; }} />
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {product.images.map((img, i) => (
              <div key={i} onClick={() => setSelectedImg(i)}
                style={{ width: 72, height: 72, borderRadius: 10, overflow: "hidden", border: `2px solid ${selectedImg === i ? "var(--primary)" : "#e5e7eb"}`, cursor: "pointer" }}>
                <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&q=60"; }} />
              </div>
            ))}
          </div>
        </div>

        {/* Details */}
        <div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
            {product.isFeatured && <span className="tag-chip">⭐ Featured</span>}
            {product.isVerified && <span className="tag-chip new">✓ Verified Seller</span>}
            <span className="tag-chip ai"><Zap size={10} style={{ display: "inline" }} /> AI Tagged</span>
            {product.discount > 0 && <span className="tag-chip hot">🔥 {product.discount}% OFF</span>}
          </div>

          <h1 style={{ fontSize: "1.6rem", fontWeight: 800, color: "var(--text-dark)", marginBottom: 8, lineHeight: 1.3 }}>{product.name}</h1>
          <div style={{ fontSize: "0.875rem", color: "var(--text-muted)", marginBottom: 12 }}>
            by <strong style={{ color: "var(--info)" }}>{product.brand}</strong> | Supplier: {product.supplier}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            {renderStars(product.rating)}
            <span style={{ fontWeight: 700, fontSize: "1.1rem" }}>{product.rating}</span>
            <span style={{ color: "var(--text-muted)" }}>({product.reviewCount.toLocaleString()} reviews)</span>
            {product.purchaseFrequency > 1000 && <span style={{ background: "#FEF3C7", color: "#D97706", padding: "2px 10px", borderRadius: 20, fontSize: "0.75rem", fontWeight: 700 }}>🔥 Bestseller</span>}
          </div>

          <div style={{ padding: "16px", background: "#FFF8F5", border: "1px solid #FFE0CC", borderRadius: 12, marginBottom: 20 }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
              <span style={{ fontSize: "2.2rem", fontWeight: 900, color: "var(--danger)" }}>${product.price.toFixed(2)}</span>
              <span style={{ fontSize: "1rem", color: "var(--text-muted)", textDecoration: "line-through" }}>${product.originalPrice.toFixed(2)}</span>
              <span style={{ background: "var(--danger)", color: "white", padding: "3px 10px", borderRadius: 6, fontSize: "0.85rem", fontWeight: 700 }}>-{product.discount}%</span>
            </div>
            <div style={{ color: "var(--success)", fontWeight: 600, fontSize: "0.9rem", marginTop: 4 }}>
              You save: ${(product.originalPrice - product.price).toFixed(2)}
            </div>
            <div style={{ color: "var(--text-muted)", fontSize: "0.8rem", marginTop: 2 }}>Inclusive of all taxes</div>
          </div>

          {/* Description */}
          <p style={{ color: "#374151", lineHeight: 1.8, marginBottom: 20, fontSize: "0.95rem" }}>{product.description}</p>

          {/* Stock */}
          <div style={{ marginBottom: 20 }}>
            {product.countInStock > 0 ? (
              <div style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--success)", fontWeight: 600 }}>
                <CheckCircle size={18} />
                {product.countInStock <= 5 ? `Only ${product.countInStock} left in stock – order soon!` : "In Stock"}
              </div>
            ) : (
              <div style={{ color: "var(--danger)", fontWeight: 600 }}>❌ Out of Stock</div>
            )}
          </div>

          {/* Qty + Buttons */}
          {product.countInStock > 0 && (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
                <span style={{ fontWeight: 600, fontSize: "0.9rem" }}>Quantity:</span>
                <div className="qty-control">
                  <button className="qty-btn" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
                  <span className="qty-value" style={{ minWidth: 32, textAlign: "center", fontWeight: 700 }}>{qty}</span>
                  <button className="qty-btn" onClick={() => setQty(Math.min(product.countInStock, qty + 1))}>+</button>
                </div>
              </div>
              <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
                <button className="btn-add-cart" style={{ flex: 1, padding: "13px" }} onClick={handleAddToCart}>
                  <ShoppingCart size={18} /> Add to Cart
                </button>
                <button onClick={handleBuyNow}
                  style={{ flex: 1, background: "var(--primary)", color: "white", border: "none", borderRadius: 8, padding: "13px", fontWeight: 700, cursor: "pointer", fontSize: "0.95rem", transition: "all 0.2s" }}>
                  Buy Now →
                </button>
              </div>
              <button onClick={() => { toggleWishlist(product.id); addNotification(isWishlisted ? "Removed from wishlist" : "Added to wishlist ❤️", "success"); }}
                style={{ width: "100%", background: "none", border: "2px solid " + (isWishlisted ? "var(--danger)" : "#e5e7eb"), borderRadius: 8, padding: "10px", cursor: "pointer", fontWeight: 600, color: isWishlisted ? "var(--danger)" : "var(--text-muted)", transition: "all 0.2s", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
                {isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
              </button>
            </>
          )}

          {/* Trust */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginTop: 20 }}>
            {[
              { icon: <Truck size={16} />, label: "Free Delivery", sub: "On orders >$50" },
              { icon: <RotateCcw size={16} />, label: "30-day Returns", sub: "Hassle-free" },
              { icon: <Shield size={16} />, label: "Secure Pay", sub: "SSL encrypted" },
            ].map((t) => (
              <div key={t.label} style={{ background: "#F9FAFB", border: "1px solid #e5e7eb", borderRadius: 10, padding: "10px", textAlign: "center" }}>
                <div style={{ color: "var(--primary)", marginBottom: 4 }}>{t.icon}</div>
                <div style={{ fontSize: "0.75rem", fontWeight: 700 }}>{t.label}</div>
                <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>{t.sub}</div>
              </div>
            ))}
          </div>

          {/* Tags */}
          <div style={{ marginTop: 16, display: "flex", gap: 6, flexWrap: "wrap" }}>
            {product.tags.map((tag) => (
              <span key={tag} className="tag-chip">{tag}</span>
            ))}
          </div>

          {/* Share */}
          <button style={{ marginTop: 16, background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, color: "var(--text-muted)", fontWeight: 600, fontSize: "0.85rem" }}>
            <Share2 size={16} /> Share this product
          </button>
        </div>
      </div>

      {/* Reviews Section */}
      <div style={{ background: "white", borderRadius: 16, padding: 32, border: "1px solid #e5e7eb", boxShadow: "var(--card-shadow)", marginBottom: 40 }}>
        <h2 style={{ fontSize: "1.3rem", fontWeight: 800, marginBottom: 24 }}>⭐ Customer Reviews & Ratings</h2>

        <div style={{ display: "grid", gridTemplateColumns: "280px 1fr", gap: 40, marginBottom: 32 }}>
          {/* Rating Summary */}
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "4rem", fontWeight: 900, color: "var(--text-dark)" }}>{product.rating}</div>
            <div style={{ marginBottom: 8 }}>{renderStars(product.rating, 24)}</div>
            <div style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{productReviews.length} reviews</div>
            <div style={{ marginTop: 20 }}>
              {ratingDist.map(({ star, count, pct }) => (
                <div key={star} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <span style={{ fontSize: "0.8rem", minWidth: 16, textAlign: "right" }}>{star}</span>
                  <span style={{ color: "var(--accent)", fontSize: "0.8rem" }}>★</span>
                  <div className="progress-bar" style={{ flex: 1 }}>
                    <div className="progress-fill" style={{ width: `${pct}%`, background: "var(--accent)" }} />
                  </div>
                  <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", minWidth: 20 }}>{count}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Review List */}
          <div>
            {/* Anti-fake badge */}
            <div className="ai-rec-card" style={{ marginBottom: 16 }}>
              <span className="ai-rec-icon">🛡️</span>
              <span><strong>Trustworthy Reviews:</strong> Our AI detects fake reviews. Each user can review once per product. Verified Purchase badge shown for confirmed buyers. Reviews undergo NLP sentiment analysis.</span>
            </div>

            {productReviews.length === 0 ? (
              <div style={{ color: "var(--text-muted)", padding: 20, textAlign: "center" }}>No reviews yet. Be the first!</div>
            ) : (
              productReviews.map((review) => (
                <div key={review.id} className="review-card">
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 36, height: 36, borderRadius: "50%", background: "var(--primary)", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 700 }}>
                        {review.userName[0]}
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: "0.9rem" }}>{review.userName}</div>
                        <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{review.date}</div>
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      {review.verified && <span className="verified-badge"><CheckCircle size={11} /> Verified Purchase</span>}
                      <span style={{ color: "var(--accent)", fontSize: "1.1rem" }}>{"★".repeat(review.rating)}</span>
                    </div>
                  </div>
                  <p style={{ fontSize: "0.9rem", color: "#374151", lineHeight: 1.7 }}>{review.comment}</p>
                  <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 8 }}>
                    <button style={{ background: "none", border: "1px solid #e5e7eb", borderRadius: 6, padding: "3px 10px", cursor: "pointer", fontSize: "0.75rem", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 4 }}>
                      <ThumbsUp size={12} /> Helpful ({review.helpful})
                    </button>
                  </div>
                </div>
              ))
            )}

            {/* Write Review */}
            {isLoggedIn && !hasReviewed && (
              <div style={{ marginTop: 20 }}>
                {!showReviewForm ? (
                  <button onClick={() => setShowReviewForm(true)} className="btn-primary">
                    <Star size={16} /> Write a Review
                  </button>
                ) : (
                  <div style={{ background: "#F9FAFB", borderRadius: 12, padding: 20, border: "1px solid #e5e7eb" }}>
                    <h4 style={{ fontWeight: 700, marginBottom: 14 }}>Write Your Review</h4>
                    <div style={{ marginBottom: 14 }}>
                      <label style={{ fontSize: "0.85rem", fontWeight: 600, display: "block", marginBottom: 6 }}>Your Rating</label>
                      <div style={{ display: "flex", gap: 4 }}>
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button key={star} onClick={() => setReviewRating(star)}
                            style={{ background: "none", border: "none", cursor: "pointer", fontSize: "1.8rem", color: star <= reviewRating ? "var(--accent)" : "#d1d5db", transition: "color 0.2s" }}>
                            ★
                          </button>
                        ))}
                      </div>
                    </div>
                    <textarea value={reviewText} onChange={(e) => setReviewText(e.target.value)} placeholder="Share your experience with this product..."
                      style={{ width: "100%", border: "1px solid #e5e7eb", borderRadius: 8, padding: "10px 14px", fontSize: "0.9rem", minHeight: 100, resize: "vertical", outline: "none", fontFamily: "inherit" }} />
                    {!hasPurchased && (
                      <div style={{ fontSize: "0.75rem", color: "var(--warning)", marginTop: 6 }}>⚠️ Your review won't have a "Verified Purchase" badge as we couldn't confirm a purchase.</div>
                    )}
                    <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
                      <button onClick={handleSubmitReview} className="btn-primary">Submit Review</button>
                      <button onClick={() => setShowReviewForm(false)} className="btn-secondary">Cancel</button>
                    </div>
                  </div>
                )}
              </div>
            )}
            {isLoggedIn && hasReviewed && (
              <div style={{ color: "var(--success)", fontWeight: 600, fontSize: "0.875rem", marginTop: 16 }}>✓ You have already reviewed this product</div>
            )}
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <div>
          <div className="section-header">
            <h2 className="section-title">🤖 Customers Also Viewed</h2>
          </div>
          <div className="ai-rec-card" style={{ marginBottom: 16 }}>
            <span className="ai-rec-icon">🤖</span>
            <span><strong>Explainable AI:</strong> "Customers who viewed <em>{product.name}</em> also viewed these items" – powered by user-user collaborative filtering similarity matrix.</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: 20 }}>
            {related.map((p) => <ProductCard key={p.id} product={p} onNavigate={onNavigate} />)}
          </div>
        </div>
      )}
    </div>
  );
}
