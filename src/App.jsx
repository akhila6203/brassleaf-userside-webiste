import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SearchModal from "./components/SearchModal";
import AuthModal from "./components/AuthModal";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import About from "./pages/About";
import Collections from "./pages/Collections";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Contact from "./pages/Contact";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Profile from "./pages/Profile";
import SetPassword from "./pages/SetPassword";
import { useAuth } from "./context/AuthContext";

import PrivacyPolicy from "./pages/PrivacyPolicy";
import ReturnPolicy from "./pages/ReturnPolicy";
import RefundPolicy from "./pages/RefundPolicy";
import ShippingPolicy from "./pages/ShippingPolicy";
import CancellationPolicy from "./pages/CancellationPolicy";

import OrderTracking from "./pages/OrderTracking";

function AppShell() {
  const { isAuthenticated } = useAuth();
  const [searchOpen, setSearchOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [pendingPath, setPendingPath] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const seen = sessionStorage.getItem("uniforms_auth_seen");
    if (!seen) {
      setAuthOpen(true);
      sessionStorage.setItem("uniforms_auth_seen", "true");
    }
  }, []);

  const requireAuth = (path = null) => {
    if (isAuthenticated) {
      if (path) navigate(path);
      return true;
    }
    setPendingPath(path);
    setAuthMode("login");
    setAuthOpen(true);
    return false;
  };

  const closeAuth = () => {
    setAuthOpen(false);
    setPendingPath(null);
  };

  const authSuccess = () => {
    setAuthOpen(false);
    if (pendingPath) navigate(pendingPath);
    setPendingPath(null);
  };

  return (
    <>
      <ScrollToTop />
      <Header onSearch={() => setSearchOpen(true)} onLoginRequired={requireAuth} />
      <Routes location={location}>
        <Route path="/" element={<Home requireAuth={requireAuth} />} />
        <Route path="/about" element={<About />} />
        <Route path="/collections" element={<Collections requireAuth={requireAuth} />} />
        <Route path="/products" element={<Products requireAuth={requireAuth} />} />
        <Route path="/products/:id" element={<ProductDetails requireAuth={requireAuth} />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/set-password" element={<SetPassword />} />
        <Route path="/reset-password" element={<SetPassword />} />

        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/return-policy" element={<ReturnPolicy />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/shipping-policy" element={<ShippingPolicy />} />
        <Route path="/cancellation-policy" element={<CancellationPolicy />} />

        <Route path="/cart" element={<Cart onLoginRequired={requireAuth} />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-success" element={<OrderSuccess />} />

        <Route
          path="/order-tracking/:orderId"
          element={<OrderTracking />}
        />

        <Route path="/profile" element={<Profile onLogin={() => requireAuth()} />} />
        <Route path="*" element={<Home requireAuth={requireAuth} />} />
      </Routes>
      <Footer />

      {searchOpen && <SearchModal onClose={() => setSearchOpen(false)} />}
      {authOpen && <AuthModal mode={authMode} onClose={closeAuth} onSuccess={authSuccess} />}
    </>
  );
}

export default function App() {
  return <BrowserRouter><AppShell /></BrowserRouter>;
}
