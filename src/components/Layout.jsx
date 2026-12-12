import { useState } from "react";
import Icon from "./Icon";
import { RouteLink } from "../routing";

export function Brand({ onClick }) {
  return (
    <RouteLink to="/home" onClick={onClick} className="brand" aria-label="SkyMart home">
      <span className="brand-mark"><Icon name="bolt" size={19} /></span>
      <span>Sky<span className="brand-accent">Mart</span></span>
    </RouteLink>
  );
}

export function Header({ account, cartCount, onOpenCart, onLogout }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="topbar">
      <div className="topbar-inner mx-auto flex w-full max-w-7xl items-center justify-between px-4 sm:px-6">
        <Brand onClick={closeMenu} />
        <nav className="desktop-nav" aria-label="Main navigation">
          <RouteLink to="/home">Home</RouteLink>
          <RouteLink to="/products">Shop</RouteLink>
          <RouteLink to="/about">About</RouteLink>
        </nav>
        <div className="topbar-actions flex items-center gap-2">
          <button
            className="icon-button cart-trigger"
            type="button"
            aria-label={`Open cart${cartCount ? `, ${cartCount} items` : ""}`}
            onClick={onOpenCart}
          >
            <Icon name="cart" size={19} />
            {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
          </button>
          {account ? (
            <button className="icon-button logout-button" type="button" title="Logout" aria-label="Log out" onClick={onLogout}>
              <Icon name="logout" size={18} />
            </button>
          ) : (
            <RouteLink className="icon-button account-button" to="/login" aria-label="Sign in">
              <Icon name="user" size={18} />
            </RouteLink>
          )}
          <button
            className="icon-button menu-trigger"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <Icon name={menuOpen ? "x" : "menu"} size={19} />
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="mobile-menu mx-auto max-w-7xl px-4 sm:px-6">
          <RouteLink to="/home" onClick={closeMenu}>Home</RouteLink>
          <RouteLink to="/products" onClick={closeMenu}>Shop</RouteLink>
          <RouteLink to="/about" onClick={closeMenu}>About</RouteLink>
          {account ? (
            <button type="button" onClick={() => { closeMenu(); onLogout(); }}>Log out</button>
          ) : (
            <RouteLink to="/login" onClick={closeMenu}>Sign in</RouteLink>
          )}
          {!account && <RouteLink to="/register" onClick={closeMenu}>Create account</RouteLink>}
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <Brand />
        <p>© {new Date().getFullYear()} SkyMart <span>·</span> Frontend demo storefront</p>
        <p className="footer-note">Checkout is not connected to a payment service.</p>
      </div>
    </footer>
  );
}
