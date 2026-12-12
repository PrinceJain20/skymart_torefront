import { useEffect, useState } from "react";
import { Header, Footer } from "./components/Layout";
import Icon from "./components/Icon";
import CartDrawer from "./components/CartDrawer";
import {
  HomePage,
  ProductsPage,
  ProductDetails,
  AboutPage,
  AuthPage,
  NotFound,
} from "./pages";
import { readLocal } from "./lib";
import { products } from "./products";
import { RouteContext, useRouter } from "./routing";

function Toast({ message }) {
  if (!message) return null;
  return (
    <div className="toast-message" role="status">
      <Icon name="check" size={17} />
      {message}
    </div>
  );
}

export default function App() {
  const { location, pathname, params, navigate } = useRouter();
  const [account, setAccount] = useState(() => {
    const saved = readLocal("skymart-demo-account", null);
    return saved && typeof saved.name === "string" && typeof saved.email === "string"
      ? saved
      : null;
  });
  const [cart, setCart] = useState(() => {
    const saved = readLocal("skymart-demo-cart", {});
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) return {};
    return Object.fromEntries(
      Object.entries(saved).filter(
        ([id, quantity]) =>
          products.some((product) => product.id === Number(id)) &&
          Number.isInteger(quantity) &&
          quantity > 0,
      ),
    );
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    window.localStorage.setItem("skymart-demo-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (!toast) return undefined;
    const timeout = window.setTimeout(() => setToast(""), 2600);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const cartCount = Object.values(cart).reduce(
    (sum, quantity) => sum + quantity,
    0,
  );
  const cartTotal = Object.entries(cart).reduce(
    (sum, [id, quantity]) =>
      sum +
      (products.find((product) => product.id === Number(id))?.price || 0) *
        quantity,
    0,
  );

  const addToCart = (product) => {
    setCart((current) => ({
      ...current,
      [product.id]: (current[product.id] || 0) + 1,
    }));
    setCartOpen(true);
    setToast("Added to cart");
  };

  const setQuantity = (id, quantity) => {
    setCart((current) => {
      const next = { ...current };
      if (quantity <= 0) delete next[id];
      else next[id] = quantity;
      return next;
    });
  };

  const removeFromCart = (id) =>
    setCart((current) => {
      const next = { ...current };
      delete next[id];
      return next;
    });

  const handleAuth = (nextAccount) => {
    setAccount(nextAccount);
    window.localStorage.setItem(
      "skymart-demo-account",
      JSON.stringify(nextAccount),
    );
    navigate("/home");
  };

  const handleLogout = () => {
    window.localStorage.removeItem("skymart-demo-account");
    setAccount(null);
    navigate("/login");
  };

  const productMatch = pathname.match(/^\/products\/(\d+)\/?$/);
  const detailProduct = productMatch
    ? products.find((product) => product.id === Number(productMatch[1]))
    : null;
  const isAuth = pathname === "/login" || pathname === "/register";

  return (
    <RouteContext.Provider value={navigate}>
      {isAuth ? (
        <AuthPage
          key={pathname}
          mode={pathname === "/register" ? "register" : "login"}
          onAuth={handleAuth}
        />
      ) : (
        <div className="app-shell">
          <Header
            account={account}
            cartCount={cartCount}
            onOpenCart={() => setCartOpen(true)}
            onLogout={handleLogout}
          />
          {pathname === "/products" ? (
            <ProductsPage
              location={location}
              params={params}
              navigate={navigate}
              onAdd={addToCart}
            />
          ) : detailProduct ? (
            <ProductDetails
              product={detailProduct}
              cart={cart}
              onAdd={addToCart}
              onQuantity={setQuantity}
              onOpenCart={() => setCartOpen(true)}
            />
          ) : pathname === "/about" ? (
            <AboutPage />
          ) : pathname === "/" || pathname === "/home" ? (
            <HomePage
              account={account}
              cartCount={cartCount}
              cartTotal={cartTotal}
              onAdd={addToCart}
            />
          ) : (
            <NotFound navigate={navigate} />
          )}
          <Footer />
          <CartDrawer
            open={cartOpen}
            cart={cart}
            onClose={() => setCartOpen(false)}
            onQuantity={setQuantity}
            onRemove={removeFromCart}
            onClear={() => setCart({})}
            onCheckout={() => {
              setCart({});
              setCartOpen(false);
              setToast("Order placed! Demo checkout only.");
            }}
          />
          <Toast message={toast} />
        </div>
      )}
    </RouteContext.Provider>
  );
}
