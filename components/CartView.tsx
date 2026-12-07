import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingCart,
  X,
  Trash2,
  Truck,
  Check,
} from "lucide-react";
import { toast } from "sonner";
import {
  clearCart,
  decreaseQuantity,
  addToCart,
  removeFromCart,
} from "@/features/cart/cartSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { getProductImage } from "@/lib/referenceImages";
export default function CartView({ onClose }: { onClose: () => void }) {
  const items = useAppSelector((s) => s.cart.items);
  const dispatch = useAppDispatch();
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const delivery = subtotal >= 500 || subtotal === 0 ? 0 : 49;
  const remaining = Math.max(0, 500 - subtotal);
  const progress = Math.min(100, (subtotal / 500) * 100);
  useEffect(() => {
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = old;
      document.removeEventListener("keydown", key);
    };
  }, [onClose]);
  function notice(title: string, description: string) {
    toast.custom(
      (id) => (
        <div className="shop-toast">
          <span className="shop-toast-check">
            <Check size={18} />
          </span>
          <div>
            <strong>{title}</strong>
            <p>{description}</p>
          </div>
          <button
            onClick={() => toast.dismiss(id)}
            aria-label="Dismiss notification"
          >
            ×
          </button>
        </div>
      ),
      { duration: 2400, position: "top-right" },
    );
  }
  return (
    <div
      className="cart-overlay"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
      >
        <div className="drawer-header">
          <div>
            <h2 id="cart-title">
              Your cart{" "}
              <span>
                {count} {count === 1 ? "item" : "items"}
              </span>
            </h2>
          </div>
          <button
            onClick={onClose}
            className="drawer-close"
            aria-label="Close cart"
          >
            <X size={20} />
          </button>
        </div>
        {!items.length ? (
          <div className="empty-cart">
            <div className="empty-cart-icon">
              <ShoppingCart size={28} />
            </div>
            <h3>Your cart is empty</h3>
            <p>Find something you love and add it to your cart.</p>
            <Link
              href="/products"
              onClick={onClose}
              className="btn btn-primary"
            >
              Explore products
            </Link>
          </div>
        ) : (
          <>
            <div className="cart-items">
              {items.map((item) => (
                <div className="cart-drawer-item" key={item.id}>
                  <Link
                    href={`/products/${item.id}`}
                    onClick={onClose}
                    className="cart-drawer-thumb"
                  >
                    <Image
                      src={getProductImage(item)}
                      alt={item.title}
                      width={90}
                      height={90}
                    />
                  </Link>
                  <div className="cart-item-copy">
                    <Link href={`/products/${item.id}`} onClick={onClose}>
                      {item.title}
                    </Link>
                    <small className="capitalize">{item.category}</small>
                    <div className="price-quantity">
                      <b>₹{item.price.toFixed(2)}</b>
                      <div className="quantity">
                        <button
                          onClick={() => dispatch(decreaseQuantity(item.id))}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={13} />
                        </button>

                        <span>{item.quantity}</span>
                        <button
                          onClick={() => {
                            dispatch(addToCart(item));
                            notice(
                              "Quantity increased",
                              `${item.title} × ${item.quantity + 1}`,
                            );
                          }}
                          aria-label="Increase quantity"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    </div>
                  </div>
                  <button
                    className="remove-item"
                    onClick={() => {
                      dispatch(removeFromCart(item.id));
                      notice("Removed from cart", item.title);
                    }}
                    aria-label={`Remove ${item.title}`}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              ))}
            </div>
            <div className="cart-summary">
              <div>
                <span>Subtotal</span>
                <b>₹{subtotal.toFixed(2)}</b>
              </div>
              <div>
                <span>Express delivery</span>
                <b className="delivery-cost">
                  {delivery === 0 ? "FREE" : `₹${delivery.toFixed(2)}`}
                </b>
              </div>
              <div className="estimated-total">
                <span>Estimated total</span>
                <b>₹{(subtotal + delivery).toFixed(2)}</b>
              </div>
              <button
                className="checkout-button"
                onClick={() => toast.info("Checkout will be available soon.")}
              >
                Proceed to checkout <ArrowRight size={17} />
              </button>
              <button className="continue-shopping" onClick={onClose}>
                Continue shopping
              </button>
              <button
                className="clear-cart"
                onClick={() => {
                  dispatch(clearCart());
                  notice("Cart cleared", "Your cart is now empty");
                }}
              >
                Clear cart
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
