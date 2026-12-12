import { useEffect, useMemo, useState } from "react";
import Icon from "./components/Icon";
import ProductCard, { CategoryCard, SectionTitle } from "./components/ProductCard";
import { Brand } from "./components/Layout";
import { RouteLink } from "./routing";
import { formatMoney, readLocal } from "./lib";
import { categories, products } from "./products";

export function HomePage({ account, cartCount, cartTotal, onAdd }) {
  const name = account?.name?.trim().split(/\s+/)[0] || "Shopper";
  const topRated = [6, 4, 13, 9, 14].map((id) => products[id - 1]);
  const arrivals = products.slice(0, 5);
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "GOOD MORNING" : hour < 18 ? "GOOD AFTERNOON" : "GOOD EVENING";

  return (
    <main className="mx-auto w-full max-w-7xl px-4 pb-14 pt-8 sm:px-6 lg:px-8">
      <section className="welcome-hero">
        <div className="welcome-copy">
          <p className="greeting">{greeting} <span aria-hidden="true">👋</span></p>
          <h1>
            {account ? <>Welcome back,<br /><span>{name}!</span></> : <>Find your next<br /><span>favourite.</span></>}
          </h1>
          <p className="hero-description">Discover today’s picks — hand-curated products across electronics, fashion, and more.</p>
          <div className="hero-actions">
            <RouteLink to="/products" className="button button-lime">Shop Now <Icon name="arrow" size={17} /></RouteLink>
            <RouteLink to="/products" className="button button-outline">View All Products</RouteLink>
          </div>
          <div className="hero-promises">
            <div><strong>{products.length}</strong><span>Products available</span></div>
            <div><strong>Free</strong><span>Delivery on $50+</span></div>
          </div>
        </div>
        <div className="hero-art" aria-label="Featured headphones">
          <div className="hero-orbit" /><div className="hero-orbit hero-orbit-two" /><div className="hero-art-glow" />
          <img src={products[0].image} alt="Wireless headphones" />
          <div className="hero-product-label"><span className="live-dot" /> TRENDING NOW <strong>Wireless audio</strong></div>
          <div className="hero-art-sticker"><Icon name="sparkle" size={18} /><span>Today's<br />pick</span></div>
        </div>
      </section>
      <section className="metric-grid mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Metric icon="cart" iconClass="icon-lime" value={cartCount} label="Cart items" detail="In your bag" />
        <Metric icon="tag" iconClass="icon-blue" value={formatMoney(cartTotal)} label="Cart value" detail="Ready to checkout" />
        <Metric icon="star" iconClass="icon-gold" value="5" label="Top products" detail="Highly rated" />
        <Metric icon="grid" iconClass="icon-purple" value={categories.length} label="Categories" detail="To explore" />
      </section>
      <section className="home-section">
        <SectionTitle title="Shop by Category" action="View All" />
        <div className="category-grid grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => <CategoryCard key={category.slug} category={category} />)}
        </div>
      </section>
      <section className="home-section">
        <SectionTitle eyebrow="THE COMMUNITY FAVOURITES" title="Top Rated" action="See all" to="/products?sort=rating" />
        <div className="product-row grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {topRated.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} compact />)}
        </div>
      </section>
      <section className="home-section">
        <SectionTitle eyebrow="JUST LANDED" title="New Arrivals" action="See all" />
        <div className="product-row grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {arrivals.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} compact />)}
        </div>
      </section>
      <section className="service-grid grid grid-cols-1 gap-3 sm:grid-cols-3">
        <Service icon="truck" title="Fast Delivery" copy="Same-day on select items" />
        <Service icon="shield" title="Secure Payments" copy="Protected checkout experience" />
        <Service icon="heart" title="Everyday Finds" copy="Useful things, picked with care" />
      </section>
    </main>
  );
}

function Metric({ icon, iconClass, value, label, detail }) {
  return (
    <div className="metric-card">
      <span className={`metric-icon ${iconClass}`}><Icon name={icon} /></span>
      <div><strong>{value}</strong><span>{label}</span><small>{detail}</small></div>
    </div>
  );
}

function Service({ icon, title, copy }) {
  return (
    <div className="service-card">
      <Icon name={icon} />
      <div><strong>{title}</strong><span>{copy}</span></div>
    </div>
  );
}

export function ProductsPage({ location, params, navigate, onAdd }) {
  const categoryParam = params.get("category") || "all";
  const sortParam = params.get("sort") || "featured";
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(categoryParam);
  const [sort, setSort] = useState(sortParam);

  useEffect(() => {
    setCategory(categoryParam);
    setSort(sortParam);
  }, [location, categoryParam, sortParam]);

  const updateRoute = (nextCategory, nextSort) => {
    const search = new URLSearchParams();
    if (nextCategory && nextCategory !== "all") search.set("category", nextCategory);
    if (nextSort && nextSort !== "featured") search.set("sort", nextSort);
    const suffix = search.toString();
    navigate(`/products${suffix ? `?${suffix}` : ""}`);
  };

  const shownProducts = useMemo(() => {
    let result = products.filter((product) => {
      const categoryMatch = category === "all" || product.category.toLowerCase() === category;
      const queryMatch = !query || `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(query.trim().toLowerCase());
      return categoryMatch && queryMatch;
    });
    if (sort === "price-low") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "price-high") result = [...result].sort((a, b) => b.price - a.price);
    if (sort === "rating" || sort === "top-rated") result = [...result].sort((a, b) => b.rating - a.rating);
    if (sort === "lowest-rated") result = [...result].sort((a, b) => a.rating - b.rating);
    return result;
  }, [category, query, sort]);

  const categoryName = categories.find((item) => item.slug === category)?.name;
  const filterActive = query.trim() || category !== "all" || sort !== "featured";

  const clearFilters = () => {
    setQuery("");
    setCategory("all");
    setSort("featured");
    navigate("/products");
  };

  return (
    <main className="mx-auto w-full max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <div className="catalog-heading">
        <div>
          <p className="section-eyebrow">FIND YOUR NEXT FAVOURITE</p>
          <h1>{categoryName || "All Products"}</h1>
          <p className="muted-copy">
            {shownProducts.length} {shownProducts.length === 1 ? "product" : "products"} found
            {categoryName ? ` in ${categoryName}` : ""}
          </p>
        </div>
        <span className="catalog-badge"><Icon name="sparkle" size={15} /> Curated for you</span>
      </div>
      <div className="filter-panel">
        <label className="search-control">
          <Icon name="search" size={18} />
          <span className="sr-only">Search products</span>
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products..." type="search" />
          {query && (
            <button type="button" aria-label="Clear search" onClick={() => setQuery("")}>
              <Icon name="x" size={16} />
            </button>
          )}
        </label>
        <label className="select-control">
          <span className="sr-only">Filter by category</span>
          <select value={category} onChange={(event) => { setCategory(event.target.value); updateRoute(event.target.value, sort); }}>
            <option value="all">All Categories</option>
            {categories.map((item) => <option key={item.slug} value={item.slug}>{item.name}</option>)}
          </select>
          <span className="select-chevron">⌄</span>
        </label>
        <label className="select-control">
          <span className="sr-only">Sort products</span>
          <select value={sort} onChange={(event) => { setSort(event.target.value); updateRoute(category, event.target.value); }}>
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low → High</option>
            <option value="price-high">Price: High → Low</option>
            <option value="rating">Top Rated</option>
            <option value="lowest-rated">Lowest Rated</option>
          </select>
          <span className="select-chevron">⌄</span>
        </label>
        {filterActive && <button type="button" className="clear-filter" onClick={clearFilters}>Clear filters</button>}
      </div>
      {filterActive && (
        <div className="active-filter-row">
          <span>Showing</span>
          {categoryName && <span className="filter-chip">{categoryName}</span>}
          {query.trim() && <span className="filter-chip">“{query.trim()}”</span>}
          {sort !== "featured" && (
            <span className="filter-chip">
              {sort === "rating" ? "Top rated" : sort === "lowest-rated" ? "Lowest rated" : sort === "price-low" ? "Price: low to high" : "Price: high to low"}
            </span>
          )}
        </div>
      )}
      {shownProducts.length ? (
        <div className="catalog-grid grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {shownProducts.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}
        </div>
      ) : (
        <div className="empty-results">
          <span className="empty-icon"><Icon name="search" size={26} /></span>
          <h2>No products found</h2>
          <p>Try another search or remove a filter to see more of SkyMart.</p>
          <button type="button" className="button button-lime" onClick={clearFilters}>Clear filters</button>
        </div>
      )}
    </main>
  );
}

export function ProductDetails({ product, cart, onAdd, onQuantity, onOpenCart }) {
  const related = products.filter((item) => item.category === product.category && item.id !== product.id).slice(0, 5);
  const quantity = cart[product.id] || 0;
  const next = products.find((item) => item.id === (product.id === products.length ? 1 : product.id + 1));

  return (
    <main className="mx-auto w-full max-w-7xl px-4 pb-16 pt-7 sm:px-6 lg:px-8">
      <div className="breadcrumbs">
        <RouteLink to="/products">Products</RouteLink><span>/</span>
        <RouteLink to={`/products?category=${product.category.toLowerCase()}`}>{product.category}</RouteLink><span>/</span>
        <span>{product.name}</span>
      </div>
      <section className="detail-layout">
        <div className="detail-image-wrap"><img src={product.image} alt={product.name} /></div>
        <div className="detail-copy">
          <span className="detail-category">{product.category}</span>
          <h1>{product.name}</h1>
          <div className="detail-rating">
            <span className="stars">★★★★★</span><strong>{product.rating.toFixed(1)}</strong><span>({product.reviews} reviews)</span>
          </div>
          <p className="detail-price">{formatMoney(product.price)}</p>
          <p className="detail-description">{product.description}</p>
          <div className="detail-cart-row">
            {quantity > 0 && (
              <div className="quantity-control" aria-label="Quantity in cart">
                <button aria-label="Decrease quantity" type="button" onClick={() => onQuantity(product.id, quantity - 1)}><Icon name="minus" size={15} /></button>
                <span>{quantity}</span>
                <button aria-label="Increase quantity" type="button" onClick={() => onQuantity(product.id, quantity + 1)}><Icon name="plus" size={15} /></button>
              </div>
            )}
            <button className="button button-lime detail-add" type="button" onClick={() => onAdd(product)}>
              {quantity > 0 ? "Add another to cart" : "Add to Cart"} <Icon name="arrow" size={17} />
            </button>
          </div>
          {quantity > 0 && (
            <button type="button" className="text-link view-cart-link" onClick={onOpenCart}>View Cart <Icon name="arrow" size={15} /></button>
          )}
          <div className="detail-promises">
            <div><Icon name="truck" /><strong>Free Delivery</strong><span>On orders $50+</span></div>
            <div><Icon name="shield" /><strong>Secure Pay</strong><span>Protected checkout</span></div>
            <div><Icon name="rotate" /><strong>Easy Returns</strong><span>30-day policy</span></div>
          </div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="home-section related-section">
          <SectionTitle title="Related Products" action="See all" to={`/products?category=${product.category.toLowerCase()}`} />
          <div className="product-row grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {related.map((item) => <ProductCard key={item.id} product={item} onAdd={onAdd} compact />)}
          </div>
        </section>
      )}
      {next && <RouteLink className="next-product-link" to={`/products/${next.id}`}>Next <Icon name="arrow" size={15} /></RouteLink>}
    </main>
  );
}

export function AboutPage() {
  const values = [
    ["Trust", "Useful details, clear prices, and a shopping flow that feels straightforward."],
    ["Speed", "A focused storefront that helps you get from discovery to decision quickly."],
    ["Community", "A catalogue inspired by the everyday things people actually use."],
    ["Quality", "A mix of practical essentials and special finds, all in one place."],
  ];

  return (
    <main className="mx-auto w-full max-w-7xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
      <section className="about-hero">
        <p className="section-eyebrow">ABOUT THE STORE</p>
        <h1>Good finds.<br /><span>Good every day.</span></h1>
        <p>SkyMart brings useful things from across your day into one easy place to shop.</p>
        <div className="about-stats">
          <div><strong>{products.length}</strong><span>Sample products</span></div>
          <div><strong>{categories.length}</strong><span>Categories</span></div>
          <div><strong>5</strong><span>Top-rated picks</span></div>
          <div><strong>1</strong><span>Simple storefront</span></div>
        </div>
      </section>
      <section className="about-story">
        <div><p className="section-eyebrow">OUR STORY</p><h2>Shopping should feel easy.</h2></div>
        <p>
          SkyMart is a frontend storefront concept built around a simple idea:
          browsing should be clear, the product details should be close at hand,
          and your cart should stay easy to manage. Explore the demo catalogue,
          compare everyday picks, and see the full journey from product discovery to a demo checkout.
        </p>
      </section>
      <section className="home-section about-values">
        <SectionTitle title="What we stand for" />
        <div className="values-grid">
          {values.map(([title, copy], index) => (
            <article className="value-card" key={title}>
              <span className={`value-number value-${index + 1}`}>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="about-cta">
        <div>
          <p className="section-eyebrow">READY TO BROWSE?</p>
          <h2>Find something good.</h2>
          <p>Take a look through all {products.length} products in the demo catalogue.</p>
        </div>
        <RouteLink className="button button-lime" to="/products">Browse Products <Icon name="arrow" size={17} /></RouteLink>
      </section>
    </main>
  );
}

export function AuthPage({ mode, onAuth }) {
  const isRegister = mode === "register";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const submit = (event) => {
    event.preventDefault();
    setError("");
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail) || password.length < 6) {
      setError("Enter a valid email and a password with at least 6 characters.");
      return;
    }
    if (isRegister && !name.trim()) {
      setError("Add your name to create an account.");
      return;
    }
    if (isRegister && password !== confirm) {
      setError("Your passwords do not match yet.");
      return;
    }

    const existing = readLocal("skymart-demo-account", null);
    const displayName = isRegister
      ? name.trim()
      : existing?.email?.toLowerCase() === normalizedEmail
        ? existing.name
        : normalizedEmail.split("@")[0].replace(/[._-]/g, " ");
    onAuth({ name: displayName || "Shopper", email: normalizedEmail });
  };

  return (
    <main className="auth-screen">
      <div className="auth-inner">
        <Brand />
        <section className="auth-card">
          <div className="auth-heading">
            <h1>{isRegister ? "Create account" : "Sign in"}</h1>
            <p>{isRegister ? "Join SkyMart and start shopping" : "Enter your credentials to continue"}</p>
          </div>
          <form onSubmit={submit} noValidate>
            {isRegister && (
              <label className="auth-field">
                <Icon name="user" size={17} /><span className="sr-only">Full name</span>
                <input autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} placeholder="Full name" />
              </label>
            )}
            <label className="auth-field">
              <Icon name="mail" size={17} /><span className="sr-only">Email address</span>
              <input autoComplete="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email address" />
            </label>
            <label className="auth-field">
              <Icon name="lock" size={17} /><span className="sr-only">Password</span>
              <input
                autoComplete={isRegister ? "new-password" : "current-password"}
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder={isRegister ? "Password (min 6 chars)" : "Password"}
                minLength={6}
              />
              <button type="button" className="field-toggle" onClick={() => setShowPassword((value) => !value)} aria-label={showPassword ? "Hide password" : "Show password"}>
                <Icon name="eye" size={17} />
              </button>
            </label>
            {isRegister && (
              <label className="auth-field">
                <Icon name="lock" size={17} /><span className="sr-only">Confirm password</span>
                <input autoComplete="new-password" type={showPassword ? "text" : "password"} value={confirm} onChange={(event) => setConfirm(event.target.value)} placeholder="Confirm password" />
              </label>
            )}
            {error && <p className="form-error" role="alert">{error}</p>}
            <button className="button button-lime auth-submit" type="submit">
              {isRegister ? "Create Account" : "Sign in"} <Icon name="arrow" size={17} />
            </button>
          </form>
          <p className="auth-switch">
            {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
            <RouteLink to={isRegister ? "/login" : "/register"}>{isRegister ? "Sign in" : "Create one"}</RouteLink>
          </p>
          <p className="demo-note">Frontend demo · No account details are sent to a server.</p>
        </section>
      </div>
    </main>
  );
}

export function NotFound({ navigate }) {
  return (
    <main className="not-found">
      <span className="empty-icon"><Icon name="search" size={26} /></span>
      <p className="section-eyebrow">404 · PAGE NOT FOUND</p>
      <h1>This page took a wrong turn.</h1>
      <p>That route isn’t part of the SkyMart demo.</p>
      <button type="button" className="button button-lime" onClick={() => navigate("/home")}>Back to home <Icon name="arrow" size={17} /></button>
    </main>
  );
}
