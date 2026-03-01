import { create } from "zustand";
import { Product, Review, reviews as allReviews } from "../data/products";

export interface User {
  id: string;
  name: string;
  email: string;
  role: "customer" | "admin" | "moderator";
  avatar: string;
  joinedDate: string;
  orders: number;
  wishlist: string[];
  browsingHistory: string[];
  language: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: "pending" | "paid" | "shipped" | "delivered";
  date: string;
  trackingNumber: string;
  courier: string;
  address: string;
  paymentMethod: string;
  isFlagged?: boolean;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface Notification {
  id: string;
  message: string;
  type: "success" | "error" | "info" | "warning";
  timestamp: string;
}

interface AppState {
  // Auth
  currentUser: User | null;
  isLoggedIn: boolean;
  users: User[];
  
  // Products
  cart: CartItem[];
  wishlist: string[];
  browsingHistory: string[];
  
  // Orders
  orders: Order[];
  
  // Chat
  chatMessages: ChatMessage[];
  isChatOpen: boolean;
  
  // UI
  notifications: Notification[];
  searchQuery: string;
  selectedCategory: string;
  
  // Reviews
  reviews: Review[];

  // Actions
  login: (email: string, password: string) => boolean;
  logout: () => void;
  register: (name: string, email: string, password: string) => boolean;
  
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  
  toggleWishlist: (productId: string) => void;
  addToBrowsingHistory: (productId: string) => void;
  
  placeOrder: (address: string, paymentMethod: string) => Order | null;
  
  sendChatMessage: (content: string) => void;
  toggleChat: () => void;
  
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string) => void;
  
  addNotification: (message: string, type: Notification["type"]) => void;
  removeNotification: (id: string) => void;
  
  addReview: (productId: string, rating: number, comment: string) => void;
  
  // Admin
  updateOrderStatus: (orderId: string, status: Order["status"]) => void;
}

const mockUsers: User[] = [
  {
    id: "u001",
    name: "Admin User",
    email: "admin@marketmingle.com",
    role: "admin",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=admin",
    joinedDate: "2023-01-01",
    orders: 0,
    wishlist: [],
    browsingHistory: ["p001", "p002", "p003"],
    language: "en",
  },
  {
    id: "u002",
    name: "Sarah Mitchell",
    email: "sarah@example.com",
    role: "customer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
    joinedDate: "2023-06-15",
    orders: 12,
    wishlist: ["p001", "p003"],
    browsingHistory: ["p001", "p002", "p004", "p006"],
    language: "en",
  },
  {
    id: "u003",
    name: "James Kumar",
    email: "james@example.com",
    role: "customer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=james",
    joinedDate: "2023-08-20",
    orders: 5,
    wishlist: ["p002"],
    browsingHistory: ["p002", "p005", "p009"],
    language: "en",
  },
];

const mockOrders: Order[] = [
  {
    id: "ORD-001",
    userId: "u002",
    items: [{ product: { id: "p001", name: "Apple MacBook Pro 14-inch M3", description: "", price: 1599.99, originalPrice: 1999.99, category: "electronics", brand: "Apple", rating: 4.8, reviewCount: 2847, countInStock: 15, images: ["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80"], tags: [], trendingScore: 98, purchaseFrequency: 450, isFeatured: true, isVerified: true, supplier: "Apple Inc.", discount: 20 }, quantity: 1 }],
    total: 1599.99,
    status: "delivered",
    date: "2024-10-15",
    trackingNumber: "TRK-7829301",
    courier: "FedEx",
    address: "123 Main St, New York, NY 10001",
    paymentMethod: "Credit Card",
  },
  {
    id: "ORD-002",
    userId: "u002",
    items: [{ product: { id: "p004", name: "Nike Air Max 270 React", description: "", price: 89.99, originalPrice: 130.00, category: "fashion", brand: "Nike", rating: 4.5, reviewCount: 8934, countInStock: 87, images: ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80"], tags: [], trendingScore: 92, purchaseFrequency: 1200, isFeatured: true, isVerified: true, supplier: "Nike Inc.", discount: 31 }, quantity: 2 }],
    total: 179.98,
    status: "shipped",
    date: "2024-11-20",
    trackingNumber: "TRK-8834512",
    courier: "UPS",
    address: "123 Main St, New York, NY 10001",
    paymentMethod: "Debit Card",
  },
  {
    id: "ORD-003",
    userId: "u003",
    items: [{ product: { id: "p002", name: "Sony WH-1000XM5", description: "", price: 279.99, originalPrice: 349.99, category: "electronics", brand: "Sony", rating: 4.7, reviewCount: 5621, countInStock: 42, images: ["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80"], tags: [], trendingScore: 95, purchaseFrequency: 780, isFeatured: true, isVerified: true, supplier: "Sony Electronics", discount: 20 }, quantity: 1 }],
    total: 279.99,
    status: "paid",
    date: "2024-11-25",
    trackingNumber: "TRK-9921043",
    courier: "DHL",
    address: "456 Oak Ave, Los Angeles, CA 90001",
    paymentMethod: "PayPal",
  },
];

const chatbotResponses: Record<string, string> = {
  hello: "👋 Hello! Welcome to Market Mingle! I'm your AI shopping assistant. How can I help you today? You can ask me about:\n• Order tracking\n• Product recommendations\n• Returns & refunds\n• FAQs",
  hi: "👋 Hi there! I'm the Market Mingle AI assistant. What can I help you with today?",
  order: "📦 To track your order, please provide your Order ID (format: ORD-XXX). You can find it in your order history under 'My Orders'.",
  track: "🔍 Enter your tracking number to get real-time updates. Our courier partners include FedEx, UPS, and DHL for fastest delivery.",
  return: "↩️ Our return policy:\n• 30 days return window\n• Free returns on most items\n• Full refund or exchange\n• Damaged items: instant replacement\n\nTo initiate a return, go to Orders > Select Order > Request Return",
  refund: "💰 Refunds are processed within 3-5 business days after we receive the returned item. The amount is credited to your original payment method.",
  delivery: "🚚 Delivery options:\n• Standard: 3-5 business days (Free over $50)\n• Express: 1-2 business days ($9.99)\n• Same Day: Available in select cities ($19.99)\n• Prime: Next day for eligible items",
  discount: "🎁 Current deals:\n• New user: 20% off first order (Code: WELCOME20)\n• Electronics: Up to 30% off\n• Flash sale every Friday 6PM-9PM\n• Refer a friend: $15 credit each",
  payment: "💳 We accept:\n• Visa, Mastercard, Amex\n• PayPal, Apple Pay, Google Pay\n• Bank Transfer\n• EMI available on orders over $200\n• All transactions are SSL encrypted",
  help: "🆘 Here's what I can help with:\n1. Order tracking & status\n2. Returns & refunds\n3. Product information\n4. Delivery options\n5. Payment methods\n6. Discounts & offers\n\nType your question or choose from above!",
  recommend: "🤖 Based on trending items, I recommend:\n• Apple MacBook Pro M3 (⭐ 4.8 - Best Seller)\n• Sony WH-1000XM5 (⭐ 4.7 - Top Rated)\n• Atomic Habits Book (⭐ 4.9 - Most Popular)\n\nWant personalized recommendations? Browse products and I'll suggest similar items!",
  human: "👤 Connecting you to a human agent... \n\nEstimated wait: <5 minutes\nQueue position: #3\n\nIn the meantime, try our FAQ at help.marketmingle.com",
  default: "🤖 I understand you're asking about that. Let me help! For complex queries, I can escalate to our support team. Common topics: order tracking, returns, payment, delivery. Type 'help' for full options.",
};

export const useStore = create<AppState>((set, get) => ({
  currentUser: null,
  isLoggedIn: false,
  users: mockUsers,
  cart: [],
  wishlist: [],
  browsingHistory: [],
  orders: mockOrders,
  chatMessages: [
    {
      id: "init",
      role: "assistant",
      content: "👋 Welcome to Market Mingle! I'm your AI-powered shopping assistant. Ask me about orders, products, returns, or anything else. Type 'help' to see all options!",
      timestamp: new Date().toISOString(),
    },
  ],
  isChatOpen: false,
  notifications: [],
  searchQuery: "",
  selectedCategory: "all",
  reviews: allReviews,

  login: (email, password) => {
    const user = mockUsers.find((u) => u.email === email);
    if (user && password === "password123") {
      set({
        currentUser: user,
        isLoggedIn: true,
        wishlist: user.wishlist,
        browsingHistory: user.browsingHistory,
      });
      return true;
    }
    return false;
  },

  logout: () => {
    set({ currentUser: null, isLoggedIn: false, cart: [], wishlist: [], browsingHistory: [] });
  },

  register: (name, email, _password) => {
    const existing = mockUsers.find((u) => u.email === email);
    if (existing) return false;
    const newUser: User = {
      id: `u${Date.now()}`,
      name,
      email,
      role: "customer",
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
      joinedDate: new Date().toISOString().split("T")[0],
      orders: 0,
      wishlist: [],
      browsingHistory: [],
      language: "en",
    };
    mockUsers.push(newUser);
    set({ currentUser: newUser, isLoggedIn: true });
    return true;
  },

  addToCart: (product) => {
    const cart = get().cart;
    const existing = cart.find((item) => item.product.id === product.id);
    if (existing) {
      set({ cart: cart.map((item) => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) });
    } else {
      set({ cart: [...cart, { product, quantity: 1 }] });
    }
  },

  removeFromCart: (productId) => {
    set({ cart: get().cart.filter((item) => item.product.id !== productId) });
  },

  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
      return;
    }
    set({ cart: get().cart.map((item) => item.product.id === productId ? { ...item, quantity } : item) });
  },

  clearCart: () => set({ cart: [] }),

  toggleWishlist: (productId) => {
    const wishlist = get().wishlist;
    const updated = wishlist.includes(productId) ? wishlist.filter((id) => id !== productId) : [...wishlist, productId];
    set({ wishlist: updated });
  },

  addToBrowsingHistory: (productId) => {
    const history = get().browsingHistory;
    const updated = [productId, ...history.filter((id) => id !== productId)].slice(0, 10);
    set({ browsingHistory: updated });
  },

  placeOrder: (address, paymentMethod) => {
    const { cart, currentUser, orders } = get();
    if (!currentUser || cart.length === 0) return null;
    const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
    const isFlagged = total > 5000;
    const newOrder: Order = {
      id: `ORD-${String(orders.length + 100).padStart(3, "0")}`,
      userId: currentUser.id,
      items: [...cart],
      total,
      status: "paid",
      date: new Date().toISOString().split("T")[0],
      trackingNumber: `TRK-${Math.floor(Math.random() * 9000000 + 1000000)}`,
      courier: ["FedEx", "UPS", "DHL"][Math.floor(Math.random() * 3)],
      address,
      paymentMethod,
      isFlagged,
    };
    set({ orders: [...orders, newOrder], cart: [] });
    return newOrder;
  },

  sendChatMessage: (content) => {
    const timestamp = new Date().toISOString();
    const userMsg: ChatMessage = { id: `msg-${Date.now()}`, role: "user", content, timestamp };
    set((state) => ({ chatMessages: [...state.chatMessages, userMsg] }));

    setTimeout(() => {
      const lower = content.toLowerCase();
      let response = chatbotResponses.default;
      for (const [key, val] of Object.entries(chatbotResponses)) {
        if (lower.includes(key)) { response = val; break; }
      }
      const botMsg: ChatMessage = { id: `msg-${Date.now() + 1}`, role: "assistant", content: response, timestamp: new Date().toISOString() };
      set((state) => ({ chatMessages: [...state.chatMessages, botMsg] }));
    }, 800);
  },

  toggleChat: () => set((state) => ({ isChatOpen: !state.isChatOpen })),

  setSearchQuery: (query) => set({ searchQuery: query }),
  setSelectedCategory: (category) => set({ selectedCategory: category }),

  addNotification: (message, type) => {
    const notification: Notification = { id: `notif-${Date.now()}`, message, type, timestamp: new Date().toISOString() };
    set((state) => ({ notifications: [...state.notifications, notification] }));
    setTimeout(() => get().removeNotification(notification.id), 4000);
  },

  removeNotification: (id) => set((state) => ({ notifications: state.notifications.filter((n) => n.id !== id) })),

  addReview: (productId, rating, comment) => {
    const { currentUser, reviews } = get();
    if (!currentUser) return;
    const existing = reviews.find((r) => r.productId === productId && r.userId === currentUser.id);
    if (existing) return;
    const newReview: Review = {
      id: `r-${Date.now()}`,
      productId,
      userId: currentUser.id,
      userName: currentUser.name,
      rating,
      comment,
      date: new Date().toISOString().split("T")[0],
      verified: get().orders.some((o) => o.userId === currentUser.id && o.items.some((i) => i.product.id === productId)),
      helpful: 0,
    };
    set({ reviews: [...reviews, newReview] });
  },

  updateOrderStatus: (orderId, status) => {
    set({ orders: get().orders.map((o) => o.id === orderId ? { ...o, status } : o) });
  },
}));
