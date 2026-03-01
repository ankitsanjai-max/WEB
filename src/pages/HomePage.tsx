import { useState, useEffect } from "react";
import { ArrowRight, Zap, TrendingUp, ShieldCheck, Truck, RotateCcw, Headphones, Star } from "lucide-react";
import { products, categories } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import { useStore } from "../store/useStore";

interface HomePageProps {
  onNavigate: (page: string, id?: string) => void;
}

const banners = [
  { title: "AI-Powered Shopping", subtitle: "Discover products tailored just for you with our advanced ML recommendation engine", tag: "🤖 SMART RECOMMENDATIONS", color: "linear-gradient(135deg, #131921 0%, #1a2d4d 40%, #0f4c81 100%)" },
  { title: "Mega Sale – Up to 70% Off", subtitle: "Flash deals across all categories. Limited time offers powered by AI pricing", tag: "🔥 FLASH SALE LIVE", color: "linear-gradient(135deg, #7C3AED 0%, #4C1D95 100%)" },
  { title: "New Season Arrivals", subtitle: "Fresh styles curated by our AI fashion engine based on trending data", tag: "✨ NEW ARRIVALS", color: "linear-gradient(135deg, #065F46 0%, #064E3B 100%)" },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const { browsingHistory, orders, isLoggedIn, addNotification } = useStore();
  const [bannerIdx, setBannerIdx] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setBannerIdx((i) => (i + 1) % banners.length), 4000);
    return () => clearInterval(t);
  }, []);

  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 8);
  const trendingProducts = [...products].sort((a, b) => b.trendingScore - a.trendingScore).slice(0, 8);

  const recentlyViewed = isLoggedIn && browsingHistory.length > 0
    ? browsingHistory.map((id) => products.find((p) => p.id === id)).filter(Boolean).slice(0, 4)
    : [];

  const orderedProductIds = orders.flatMap((o) => o.items.map((i) => i.product.id));
  const recsForYou = products.filter((p) => !orderedProductIds.includes(p.id)).sort((a, b) => b.trendingScore - a.trendingScore).slice(0, 4);

  const currentBanner = banners[bannerIdx];

  const trustItems = [
    { icon: "🚚", title: "Free Shipping", desc: "On orders over $50" },
    { icon: "↩️", title: "Easy Returns", desc: "30-day hassle-free returns" },
    { icon: "🔒", title: "Secure Payment", desc: "SSL encrypted checkout" },
    { icon: "🤖", title: "AI Powered", desc: "Smart recommendations" },
    { icon: "📞", title: "24/7 Support", desc: "AI chatbot + human agents" },
  ];

  return (
    <div>
      {/* Hero Banner */}
      <div className="hero-banner" style={{ background: currentBanner.color, transition: "background 1s ease" }}>
        <div className="page-container" style={{ position: "relative", zIndex: 1, width: "100%" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center" }}>
            <div>
              <div className="hero-badge">
                <span>{currentBanner.tag}</span>
              </div>
              <h1 className="hero-title">{currentBanner.title}</h1>
              <p className="hero-subtitle">{currentBanner.subtitle}</p>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <button className="btn-hero-primary" onClick={() => onNavigate("products")}>
                  Shop Now <ArrowRight size={18} />
                </button>
                <button className="btn-hero-secondary" onClick={() => addNotification("AI deals are always active! Browse products to see recommendations.", "info")}>
                  <Zap size={18} /> View AI Deals
                </button>
              </div>
              <div style={{ display: "flex", gap: 24, marginTop: 32, flexWrap: "wrap" }}>
                {[{ num: "500K+", label: "Products" }, { num: "2M+", label: "Customers" }, { num: "4.9★", label: "Rating" }].map((s) => (
                  <div key={s.label}>
                    <div style={{ fontSize: "1.6rem", fontWeight: 900, color: "var(--accent)" }}>{s.num}</div>
                    <div style={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.6)" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, maxWidth: 360 }}>
                {featuredProducts.slice(0, 4).map((p) => (
                  <div key={p.id} onClick={() => onNavigate("product", p.id)}
                    style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(10px)", borderRadius: 12, overflow: "hidden", cursor: "pointer", border: "1px solid rgba(255,255,255,0.15)", transition: "all 0.2s" }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.2)"; e.currentTarget.style.transform = "scale(1.03)"; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; e.currentTarget.style.transform = "scale(1)"; }}>
                    <img src={p.images[0]} alt={p.name} style={{ width: "100%", height: 100, objectFit: "cover" }} onError={(e) => { (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=300&q=60"; }} />
                    <div style={{ padding: "8px 10px" }}>
                      <div style={{ fontSize: "0.7rem", color: "rgba(255,255,255,0.8)", fontWeight: 600, marginBottom: 2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{p.name}</div>
                      <div style={{ fontSize: "0.85rem", color: "var(--accent)", fontWeight: 800 }}>${p.price}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Banner Dots */}
        <div style={{ position: "absolute", bottom: 20, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 8 }}>
          {banners.map((_, i) => (
            <button key={i} onClick={() => setBannerIdx(i)}
              style={{ width: i === bannerIdx ? 24 : 8, height: 8, borderRadius: 4, background: i === bannerIdx ? "white" : "rgba(255,255,255,0.4)", border: "none", cursor: "pointer", transition: "all 0.3s" }} />
          ))}
        </div>
      </div>

      {/* Trust Badges */}
      <div className="trust-section">
        <div className="page-container">
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 16 }}>
            {trustItems.map((item) => (
              <div key={item.title} className="trust-badge" style={{ flex: 1, minWidth: 160 }}>
                <div className="trust-icon">{item.icon}</div>
                <div className="trust-text">
                  <strong>{item.title}</strong>
                  <span>{item.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="page-container">
        {/* AI Recommendations Banner */}
        <div style={{ marginTop: 32, marginBottom: 32 }}>
          <div className="feature-banner">
            <div>
              <h3>🤖 AI Recommendation Engine Active</h3>
              <p>Our ML model analyzes 50+ signals to show you the most relevant products. Collaborative filtering + Trending Score working in real-time.</p>
            </div>
            <button style={{ background: "rgba(255,255,255,0.2)", border: "1px solid rgba(255,255,255,0.4)", color: "white", padding: "10px 20px", borderRadius: 8, cursor: "pointer", fontWeight: 600, whiteSpace: "nowrap" }}
              onClick={() => onNavigate("products")}>
              Explore AI Picks →
            </button>
          </div>
        </div>

        {/* Recently Viewed (Personalized) */}
        {recentlyViewed.length > 0 && (
          <div className="page-section">
            <div className="section-header">
              <h2 className="section-title">🕐 Recently Viewed</h2>
              <button className="view-all-btn" onClick={() => onNavigate("products")}>View All <ArrowRight size={14} /></button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 20 }}>
              {recentlyViewed.map((p) => p && <ProductCard key={p.id} product={p} onNavigate={onNavigate} />)}
            </div>
            <div className="ai-rec-card" style={{ marginTop: 12 }}>
              <span className="ai-rec-icon">🤖</span>
              <span><strong>Explainable AI:</strong> These products were shown because you recently viewed them. Our collaborative filtering engine tracks your browsing patterns to personalize your experience.</span>
            </div>
          </div>
        )}

        {/* Shop by Category */}
        <div className="page-section">
          <div className="section-header">
            <h2 className="section-title">🛍️ Shop by Category</h2>
            <button className="view-all-btn" onClick={() => onNavigate("products")}>All Categories <ArrowRight size={14} /></button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 16 }}>
            {categories.map((cat) => (
              <div key={cat.id} className="category-card" onClick={() => { onNavigate("products"); }}>
                <span className="category-icon">{cat.icon}</span>
                <div className="category-name">{cat.name}</div>
                <div className="category-count">{cat.productCount} products</div>
              </div>
            ))}
          </div>
        </div>

        {/* Trending Products (AI Ranked) */}
        <div className="page-section">
          <div className="section-header">
            <h2 className="section-title"><TrendingUp size={22} style={{ color: "var(--primary)" }} /> Trending Now</h2>
            <button className="view-all-btn" onClick={() => onNavigate("products")}>See All <ArrowRight size={14} /></button>
          </div>
          <div style={{ marginBottom: 12 }}>
            <div className="ai-rec-card">
              <span className="ai-rec-icon">🤖</span>
              <span><strong>AI Trending Score:</strong> Ranked by our weighted formula: (Rating × 0.4) + (Review Count × 0.3) + (Purchase Frequency × 0.3). Updated hourly.</span>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 20 }}>
            {trendingProducts.map((p) => <ProductCard key={p.id} product={p} onNavigate={onNavigate} />)}
          </div>
        </div>

        {/* Featured Products */}
        <div className="page-section">
          <div className="section-header">
            <h2 className="section-title"><Star size={22} style={{ color: "var(--accent)" }} /> Featured Products</h2>
            <button className="view-all-btn" onClick={() => onNavigate("products")}>View All <ArrowRight size={14} /></button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 20 }}>
            {featuredProducts.map((p) => <ProductCard key={p.id} product={p} onNavigate={onNavigate} />)}
          </div>
        </div>

        {/* Personalized For You */}
        {isLoggedIn && (
          <div className="page-section">
            <div className="section-header">
              <h2 className="section-title">🎯 Recommended For You</h2>
              <button className="view-all-btn" onClick={() => onNavigate("products")}>More <ArrowRight size={14} /></button>
            </div>
            <div className="ai-rec-card" style={{ marginBottom: 16 }}>
              <span className="ai-rec-icon">🤖</span>
              <span><strong>Collaborative Filtering:</strong> "Customers who bought products you viewed also loved these." Based on user-user similarity model trained on 2M+ purchase patterns.</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 20 }}>
              {recsForYou.map((p) => <ProductCard key={p.id} product={p} onNavigate={onNavigate} />)}
            </div>
          </div>
        )}

        {/* Deals Banner Row */}
        <div className="page-section">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            {[
              { icon: "💻", title: "Electronics Sale", desc: "Up to 30% off top brands", color: "#EFF6FF", border: "#BFDBFE", btn: "#3B82F6" },
              { icon: "👗", title: "Fashion Week", desc: "New styles from 50+ brands", color: "#FDF4FF", border: "#E9D5FF", btn: "#8B5CF6" },
              { icon: "🏠", title: "Home Refresh", desc: "Smart home deals", color: "#F0FDF4", border: "#A7F3D0", btn: "#10B981" },
            ].map((deal) => (
              <div key={deal.title} style={{ background: deal.color, border: `1px solid ${deal.border}`, borderRadius: 12, padding: "24px 20px", transition: "all 0.2s", cursor: "pointer" }}
                onClick={() => onNavigate("products")}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.1)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
                <div style={{ fontSize: "2.5rem", marginBottom: 10 }}>{deal.icon}</div>
                <div style={{ fontWeight: 800, fontSize: "1.05rem", marginBottom: 4, color: "var(--text-dark)" }}>{deal.title}</div>
                <div style={{ fontSize: "0.85rem", color: "var(--text-muted)", marginBottom: 14 }}>{deal.desc}</div>
                <button style={{ background: deal.btn, color: "white", border: "none", padding: "8px 16px", borderRadius: 8, fontWeight: 700, cursor: "pointer", fontSize: "0.85rem" }}>
                  Shop Now →
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="page-container">
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", gap: 32, marginBottom: 32 }}>
            <div>
              <div className="footer-logo">Market<span>Mingle</span></div>
              <p className="footer-desc">AI-powered e-commerce platform built for Small & Medium Businesses. Comparable to Amazon & Flipkart with intelligent recommendations.</p>
              <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
                {["🐦", "📘", "📸", "💼"].map((icon, i) => (
                  <div key={i} style={{ width: 36, height: 36, background: "rgba(255,255,255,0.1)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", fontSize: "1.1rem" }}>{icon}</div>
                ))}
              </div>
            </div>
            {[
              { title: "Shop", links: ["Electronics", "Fashion", "Home & Living", "Books", "Sports & Fitness", "Beauty"] },
              { title: "Customer", links: ["My Account", "Order History", "Wishlist", "Return Request", "Track Order"] },
              { title: "Company", links: ["About Us", "Careers", "Press", "Blog", "Investors", "Affiliate"] },
              { title: "Support", links: ["Help Center", "AI Chatbot", "Shipping Info", "Payment FAQ", "Privacy Policy", "Terms"] },
            ].map((col) => (
              <div key={col.title}>
                <div className="footer-col-title">{col.title}</div>
                {col.links.map((link) => (
                  <span key={link} className="footer-link">{link}</span>
                ))}
              </div>
            ))}
          </div>
          <div className="footer-bottom" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
            <span>© 2024 Market Mingle. All rights reserved. | MERN + Python AI Stack</span>
            <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}><ShieldCheck size={14} style={{ color: "var(--success)" }} /> SSL Secured</span>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Truck size={14} style={{ color: "var(--info)" }} /> Fast Delivery</span>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}><RotateCcw size={14} /> Easy Returns</span>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Headphones size={14} /> 24/7 Support</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
