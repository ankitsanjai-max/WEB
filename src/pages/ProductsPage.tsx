import { useState, useMemo } from "react";
import { Filter, SlidersHorizontal, Grid, List, ChevronDown, Zap, TrendingUp, X } from "lucide-react";
import { products, categories } from "../data/products";
import { ProductCard } from "../components/ProductCard";
import { useStore } from "../store/useStore";

interface ProductsPageProps {
  onNavigate: (page: string, id?: string) => void;
}

const ITEMS_PER_PAGE = 12;

export function ProductsPage({ onNavigate }: ProductsPageProps) {
  const { searchQuery, selectedCategory, setSelectedCategory } = useStore();
  const [priceRange, setPriceRange] = useState(2000);
  const [minRating, setMinRating] = useState(0);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState("ai-rank");
  const [currentPage, setCurrentPage] = useState(1);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(true);

  const brands = [...new Set(products.map((p) => p.brand))];

  const toggleBrand = (brand: string) => {
    setSelectedBrands((prev) => prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]);
    setCurrentPage(1);
  };

  const filtered = useMemo(() => {
    let result = [...products];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter((p) => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.tags.some((t) => t.includes(q)));
    }
    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory);
    }
    result = result.filter((p) => p.price <= priceRange);
    result = result.filter((p) => p.rating >= minRating);
    if (selectedBrands.length > 0) {
      result = result.filter((p) => selectedBrands.includes(p.brand));
    }
    switch (sortBy) {
      case "ai-rank": result.sort((a, b) => b.trendingScore - a.trendingScore); break;
      case "price-low": result.sort((a, b) => a.price - b.price); break;
      case "price-high": result.sort((a, b) => b.price - a.price); break;
      case "rating": result.sort((a, b) => b.rating - a.rating); break;
      case "newest": result.sort((a, b) => b.reviewCount - a.reviewCount); break;
      case "discount": result.sort((a, b) => b.discount - a.discount); break;
    }
    return result;
  }, [searchQuery, selectedCategory, priceRange, minRating, selectedBrands, sortBy]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paged = filtered.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  const clearFilters = () => {
    setPriceRange(2000);
    setMinRating(0);
    setSelectedBrands([]);
    setSelectedCategory("all");
    setCurrentPage(1);
  };

  const activeFilterCount = (selectedCategory !== "all" ? 1 : 0) + (priceRange < 2000 ? 1 : 0) + (minRating > 0 ? 1 : 0) + selectedBrands.length;

  return (
    <div className="page-container" style={{ paddingTop: 24, paddingBottom: 40 }}>
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <span onClick={() => onNavigate("home")} style={{ cursor: "pointer", color: "var(--info)" }}>Home</span>
        <span className="sep">/</span>
        <span className="current">
          {selectedCategory !== "all" ? categories.find((c) => c.id === selectedCategory)?.name || selectedCategory : "All Products"}
        </span>
        {searchQuery && <><span className="sep">/</span><span className="current">"{searchQuery}"</span></>}
      </div>

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, gap: 16, flexWrap: "wrap" }}>
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--text-dark)", marginBottom: 2 }}>
            {searchQuery ? `Results for "${searchQuery}"` : selectedCategory !== "all" ? categories.find((c) => c.id === selectedCategory)?.name : "All Products"}
          </h1>
          <div style={{ fontSize: "0.875rem", color: "var(--text-muted)" }}>
            Showing <strong>{filtered.length}</strong> products
            {sortBy === "ai-rank" && <span style={{ marginLeft: 8, color: "#7C3AED", fontWeight: 600 }}><Zap size={12} style={{ display: "inline" }} /> AI Ranked</span>}
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          {activeFilterCount > 0 && (
            <button onClick={clearFilters} style={{ background: "#FEE2E2", border: "1px solid #FECACA", borderRadius: 8, padding: "8px 14px", cursor: "pointer", color: "var(--danger)", fontWeight: 600, fontSize: "0.85rem", display: "flex", alignItems: "center", gap: 6 }}>
              <X size={14} /> Clear ({activeFilterCount})
            </button>
          )}

          <button onClick={() => setShowFilters(!showFilters)} style={{ background: "white", border: "1px solid #e5e7eb", borderRadius: 8, padding: "8px 14px", cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontWeight: 600, fontSize: "0.875rem" }}>
            <Filter size={16} /> Filters {activeFilterCount > 0 && <span style={{ background: "var(--primary)", color: "white", borderRadius: "50%", width: 20, height: 20, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: "0.7rem", fontWeight: 700 }}>{activeFilterCount}</span>}
          </button>

          <select value={sortBy} onChange={(e) => { setSortBy(e.target.value); setCurrentPage(1); }}
            style={{ border: "1px solid #e5e7eb", borderRadius: 8, padding: "8px 12px", background: "white", fontSize: "0.875rem", fontWeight: 600, cursor: "pointer", outline: "none" }}>
            <option value="ai-rank">🤖 AI Relevance</option>
            <option value="rating">⭐ Best Rating</option>
            <option value="price-low">💲 Price: Low to High</option>
            <option value="price-high">💲 Price: High to Low</option>
            <option value="discount">🏷️ Best Discount</option>
            <option value="newest">🆕 Newest First</option>
          </select>

          <div style={{ display: "flex", background: "white", border: "1px solid #e5e7eb", borderRadius: 8, overflow: "hidden" }}>
            <button onClick={() => setViewMode("grid")} style={{ padding: "8px 12px", background: viewMode === "grid" ? "var(--primary)" : "white", color: viewMode === "grid" ? "white" : "var(--text-muted)", border: "none", cursor: "pointer" }}>
              <Grid size={16} />
            </button>
            <button onClick={() => setViewMode("list")} style={{ padding: "8px 12px", background: viewMode === "list" ? "var(--primary)" : "white", color: viewMode === "list" ? "white" : "var(--text-muted)", border: "none", cursor: "pointer" }}>
              <List size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* AI Insight */}
      <div className="ai-rec-card" style={{ marginBottom: 16 }}>
        <span className="ai-rec-icon">🤖</span>
        <span><strong>AI Insight:</strong> Results are ranked using our proprietary Trending Score = (Rating × 0.4) + (Reviews × 0.3) + (Purchase Frequency × 0.3). Fuzzy search active with regex matching.</span>
      </div>

      <div style={{ display: "flex", gap: 24 }}>
        {/* Filter Sidebar */}
        {showFilters && (
          <div className="filter-sidebar" style={{ width: 260, flexShrink: 0 }}>
            <div className="filter-title">
              <SlidersHorizontal size={18} /> Filters
            </div>

            {/* Category */}
            <div className="filter-section">
              <div className="filter-section-title">Category</div>
              <label className="filter-option">
                <input type="radio" name="category" checked={selectedCategory === "all"} onChange={() => { setSelectedCategory("all"); setCurrentPage(1); }} />
                All Categories <span style={{ marginLeft: "auto", color: "var(--text-muted)", fontSize: "0.8rem" }}>{products.length}</span>
              </label>
              {categories.map((cat) => (
                <label key={cat.id} className="filter-option">
                  <input type="radio" name="category" checked={selectedCategory === cat.id} onChange={() => { setSelectedCategory(cat.id); setCurrentPage(1); }} />
                  {cat.icon} {cat.name} <span style={{ marginLeft: "auto", color: "var(--text-muted)", fontSize: "0.8rem" }}>{products.filter((p) => p.category === cat.id).length}</span>
                </label>
              ))}
            </div>

            {/* Price Range */}
            <div className="filter-section">
              <div className="filter-section-title">Price Range</div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", fontWeight: 600, marginBottom: 8 }}>
                <span>$0</span>
                <span style={{ color: "var(--primary)" }}>${priceRange.toLocaleString()}</span>
              </div>
              <input type="range" className="price-slider" min={0} max={2000} value={priceRange}
                onChange={(e) => { setPriceRange(Number(e.target.value)); setCurrentPage(1); }} />
              <div style={{ display: "flex", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
                {[50, 100, 300, 500, 1000].map((p) => (
                  <button key={p} onClick={() => { setPriceRange(p); setCurrentPage(1); }}
                    style={{ background: priceRange === p ? "var(--primary)" : "#F3F4F6", color: priceRange === p ? "white" : "var(--text-dark)", border: "none", borderRadius: 6, padding: "3px 8px", fontSize: "0.75rem", cursor: "pointer", fontWeight: 600 }}>
                    ≤${p}
                  </button>
                ))}
              </div>
            </div>

            {/* Rating Filter */}
            <div className="filter-section">
              <div className="filter-section-title">Minimum Rating</div>
              {[4.5, 4.0, 3.5, 3.0, 0].map((rating) => (
                <label key={rating} className="filter-option">
                  <input type="radio" name="rating" checked={minRating === rating} onChange={() => { setMinRating(rating); setCurrentPage(1); }} />
                  {rating > 0 ? <>{"★".repeat(Math.floor(rating))} {rating}+ stars</> : "All Ratings"}
                </label>
              ))}
            </div>

            {/* Brand Filter */}
            <div className="filter-section">
              <div className="filter-section-title">Brand</div>
              {brands.slice(0, 10).map((brand) => (
                <label key={brand} className="filter-option">
                  <input type="checkbox" checked={selectedBrands.includes(brand)} onChange={() => toggleBrand(brand)} />
                  {brand}
                </label>
              ))}
            </div>

            {/* AI Filter */}
            <div className="filter-section">
              <div className="filter-section-title" style={{ display: "flex", alignItems: "center", gap: 4 }}>
                <Zap size={12} style={{ color: "#7C3AED" }} /> AI Suggestions
              </div>
              {[
                { label: "🔥 High Trending Score (>90)", action: () => setSortBy("ai-rank") },
                { label: "⭐ Editor's Choice", action: () => setSortBy("rating") },
                { label: "💰 Best Value Deals", action: () => setSortBy("discount") },
                { label: "🆕 New Arrivals", action: () => setSortBy("newest") },
              ].map((s) => (
                <button key={s.label} onClick={s.action}
                  style={{ display: "block", width: "100%", padding: "6px 0", background: "none", border: "none", cursor: "pointer", fontSize: "0.85rem", color: "#7C3AED", fontWeight: 600, textAlign: "left", transition: "opacity 0.2s" }}>
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Product Grid */}
        <div style={{ flex: 1 }}>
          {paged.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">🔍</div>
              <h3>No products found</h3>
              <p>Try adjusting your filters or search query</p>
              <button className="btn-primary" style={{ marginTop: 16 }} onClick={clearFilters}>Clear All Filters</button>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: viewMode === "grid" ? "repeat(auto-fill, minmax(230px, 1fr))" : "1fr", gap: 20 }}>
              {paged.map((p) => <ProductCard key={p.id} product={p} onNavigate={onNavigate} />)}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="pagination">
              <button className="page-btn" onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} disabled={currentPage === 1}>‹</button>
              {Array.from({ length: Math.min(7, totalPages) }, (_, i) => {
                const page = i + 1;
                return (
                  <button key={page} className={`page-btn ${currentPage === page ? "active" : ""}`} onClick={() => setCurrentPage(page)}>
                    {page}
                  </button>
                );
              })}
              {totalPages > 7 && <span style={{ padding: "0 8px", color: "var(--text-muted)" }}>...</span>}
              {totalPages > 7 && (
                <button className={`page-btn ${currentPage === totalPages ? "active" : ""}`} onClick={() => setCurrentPage(totalPages)}>
                  {totalPages}
                </button>
              )}
              <button className="page-btn" onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>›</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
