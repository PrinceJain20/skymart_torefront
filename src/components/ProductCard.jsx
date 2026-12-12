import Icon from "./Icon";
import { formatMoney } from "../lib";
import { RouteLink } from "../routing";

export function SectionTitle({ eyebrow, title, action, to = "/products" }) {
  return (
    <div className="section-title-row flex items-end justify-between gap-4">
      <div>
        {eyebrow && <p className="section-eyebrow">{eyebrow}</p>}
        <h2 className="section-title">{title}</h2>
      </div>
      {action && (
        <RouteLink className="text-link" to={to}>
          {action}
          <Icon name="arrow" size={15} />
        </RouteLink>
      )}
    </div>
  );
}

export function CategoryCard({ category }) {
  return (
    <RouteLink className="category-card" to={`/products?category=${category.slug}`}>
      <span className="category-emoji" aria-hidden="true">{category.emoji}</span>
      <span className="category-name">{category.name}</span>
      <span className="category-count">{category.count} items</span>
    </RouteLink>
  );
}

export default function ProductCard({ product, onAdd, compact = false }) {
  return (
    <article className={`product-card ${compact ? "product-card-compact" : ""}`}>
      <RouteLink
        to={`/products/${product.id}`}
        className="product-image-link"
        aria-label={`View ${product.name}`}
      >
        <div className="product-photo">
          <img src={product.image} alt={product.name} loading="lazy" />
          <span className="product-category-pill">{product.category}</span>
        </div>
      </RouteLink>
      <div className="product-card-body">
        <span className="product-eyebrow">{product.category}</span>
        <RouteLink to={`/products/${product.id}`} className="product-title">
          {product.name}
        </RouteLink>
        <div
          className="rating-line"
          aria-label={`${product.rating} out of 5 stars, ${product.reviews} reviews`}
        >
          <span className="stars" aria-hidden="true">★★★★★</span>
          <span className="rating-number">{product.rating.toFixed(1)}</span>
          <span className="review-count">({product.reviews})</span>
        </div>
        <div className="product-card-bottom">
          <span className="product-price">{formatMoney(product.price)}</span>
          <button
            type="button"
            className="add-button"
            aria-label={`Add ${product.name} to cart`}
            onClick={() => onAdd(product)}
          >
            <Icon name="plus" size={16} /> <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
}
