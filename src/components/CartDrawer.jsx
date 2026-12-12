import { useEffect } from "react";
import Icon from "./Icon";
import { formatMoney } from "../lib";
import { RouteLink } from "../routing";
import { products } from "../products";

export default function CartDrawer({
  open,
  cart,
  onClose,
  onQuantity,
  onRemove,
  onClear,
  onCheckout,
}) {
  const items = Object.entries(cart)
    .map(([id, quantity]) => ({
      product: products.find((product) => product.id === Number(id)),
      quantity,
    }))
    .filter((item) => item.product);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  useEffect(() => {
    if (!open) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", closeOnEscape);
    document.body.classList.add("drawer-open");
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      document.body.classList.remove("drawer-open");
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="drawer-layer">
      <button type="button" className="drawer-scrim" aria-label="Close cart" onClick={onClose} />
      <aside className="cart-drawer" role="dialog" aria-modal="true" aria-labelledby="cart-heading">
        <div className="drawer-header">
          <div>
            <h2 id="cart-heading">Cart</h2>
            <span>{count} {count === 1 ? "item" : "items"}</span>
          </div>
          <button type="button" className="icon-button" aria-label="Close cart" onClick={onClose}>
            <Icon name="x" />
          </button>
        </div>
        {items.length ? (
          <>
            <div className="drawer-items">
              {items.map(({ product, quantity }) => (
                <article className="drawer-item" key={product.id}>
                  <RouteLink to={`/products/${product.id}`} onClick={onClose} className="drawer-item-image">
                    <img src={product.image} alt="" />
                  </RouteLink>
                  <div className="drawer-item-copy">
                    <RouteLink to={`/products/${product.id}`} onClick={onClose} className="drawer-item-title">
                      {product.name}
                    </RouteLink>
                    <div className="drawer-item-price">
                      <strong>{formatMoney(product.price * quantity)}</strong>
                      <span>{formatMoney(product.price)} each</span>
                    </div>
                    <div className="drawer-quantity">
                      <button type="button" aria-label={`Decrease ${product.name}`} onClick={() => onQuantity(product.id, quantity - 1)}>
                        <Icon name="minus" size={13} />
                      </button>
                      <span>{quantity}</span>
                      <button type="button" aria-label={`Increase ${product.name}`} onClick={() => onQuantity(product.id, quantity + 1)}>
                        <Icon name="plus" size={13} />
                      </button>
                      <button type="button" className="remove-item" onClick={() => onRemove(product.id)}>Remove</button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            <div className="drawer-footer">
              <div className="drawer-subtotal">
                <span>Subtotal</span>
                <strong>{formatMoney(total)}</strong>
              </div>
              <p>Demo checkout only. No payment is collected.</p>
              <button type="button" className="button button-lime checkout-button" onClick={onCheckout}>
                Checkout <Icon name="arrow" size={17} />
              </button>
              <button type="button" className="clear-cart" onClick={onClear}>Clear cart</button>
            </div>
          </>
        ) : (
          <div className="empty-cart">
            <span className="empty-icon"><Icon name="cart" size={26} /></span>
            <h3>Cart is empty</h3>
            <p>Go shop something cool!</p>
            <RouteLink to="/products" className="button button-lime" onClick={onClose}>Browse Products</RouteLink>
          </div>
        )}
      </aside>
    </div>
  );
}
