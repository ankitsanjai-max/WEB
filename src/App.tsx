import { useState, useCallback } from "react";
import { Navbar } from "./components/Navbar";
import { CartDrawer } from "./components/CartDrawer";
import { AuthModal } from "./components/AuthModal";
import { ChatBot } from "./components/ChatBot";
import { NotificationSystem } from "./components/NotificationSystem";
import { HomePage } from "./pages/HomePage";
import { ProductsPage } from "./pages/ProductsPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { OrdersPage } from "./pages/OrdersPage";
import { ProfilePage } from "./pages/ProfilePage";
import { WishlistPage } from "./pages/WishlistPage";
import { AdminDashboard } from "./pages/AdminDashboard";
import { useStore } from "./store/useStore";

type Page = "home" | "products" | "product" | "checkout" | "orders" | "profile" | "wishlist" | "admin";

export function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [selectedProductId, setSelectedProductId] = useState<string>("");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const { addToBrowsingHistory, isLoggedIn, currentUser } = useStore();

  const handleNavigate = useCallback((page: string, id?: string) => {
    // Admin guard
    if (page === "admin" && currentUser?.role !== "admin") {
      setIsAuthOpen(true);
      return;
    }
    // Auth guard for protected pages
    if ((page === "checkout" || page === "orders" || page === "profile" || page === "wishlist") && !isLoggedIn) {
      setIsAuthOpen(true);
      return;
    }

    if (page === "product" && id) {
      setSelectedProductId(id);
      addToBrowsingHistory(id);
    }

    setCurrentPage(page as Page);
    // Scroll to top on navigation
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [isLoggedIn, currentUser, addToBrowsingHistory]);

  const renderPage = () => {
    // Admin dashboard takes full screen (no navbar)
    if (currentPage === "admin") {
      return <AdminDashboard onNavigate={handleNavigate} />;
    }

    return (
      <>
        <Navbar
          onNavigate={handleNavigate}
          currentPage={currentPage}
          onOpenAuth={() => setIsAuthOpen(true)}
          onOpenCart={() => setIsCartOpen(true)}
        />

        <main style={{ minHeight: "calc(100vh - 120px)" }}>
          {currentPage === "home" && <HomePage onNavigate={handleNavigate} />}
          {currentPage === "products" && <ProductsPage onNavigate={handleNavigate} />}
          {currentPage === "product" && selectedProductId && (
            <ProductDetailPage productId={selectedProductId} onNavigate={handleNavigate} />
          )}
          {currentPage === "checkout" && <CheckoutPage onNavigate={handleNavigate} />}
          {currentPage === "orders" && <OrdersPage onNavigate={handleNavigate} />}
          {currentPage === "profile" && <ProfilePage onNavigate={handleNavigate} />}
          {currentPage === "wishlist" && <WishlistPage onNavigate={handleNavigate} />}
        </main>

        {/* Cart Drawer */}
        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          onNavigate={handleNavigate}
        />

        {/* Auth Modal */}
        <AuthModal
          isOpen={isAuthOpen}
          onClose={() => setIsAuthOpen(false)}
        />

        {/* AI Chatbot */}
        <ChatBot />

        {/* Notification System */}
        <NotificationSystem />
      </>
    );
  };

  return (
    <div className="fade-in">
      {renderPage()}
    </div>
  );
}
