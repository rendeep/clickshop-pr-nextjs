import { useState } from "react";
import { Minus, Plus, ShoppingCart, Check } from "lucide-react";
import { toast } from "sonner";
import { addQuantity } from "@/features/cart/cartSlice";
import { useAppDispatch } from "@/lib/hooks";
import type { Product } from "@/types/product";

export default function ProductPurchaseControls({
  product,
}: {
  product: Product;
}) {
  const [quantity, setQuantity] = useState(1);
  const dispatch = useAppDispatch();
  const max = Math.max(1, product.stock);
  function add() {
    dispatch(addQuantity({ product, quantity }));
    toast.custom(
      (id) => (
        <div className="shop-toast">
          <span className="shop-toast-check">
            <Check size={18} />
          </span>
          <div>
            <strong>Added to cart</strong>
            <p>
              {product.title} × {quantity}
            </p>
          </div>
          <button
            onClick={() => toast.dismiss(id)}
            aria-label="Dismiss notification"
          >
            ×
          </button>
        </div>
      ),
      { duration: 2600, position: "top-right" },
    );
  }
  return (
    <div className="detail-purchase-controls">
      <div className="detail-quantity" aria-label="Choose quantity">
        <button
          type="button"
          onClick={() => setQuantity((value) => Math.max(1, value - 1))}
          disabled={quantity <= 1}
          aria-label="Decrease quantity"
        >
          <Minus size={16} />
        </button>
        <span aria-live="polite">{quantity}</span>
        <button
          type="button"
          onClick={() => setQuantity((value) => Math.min(max, value + 1))}
          disabled={quantity >= max}
          aria-label="Increase quantity"
        >
          <Plus size={16} />
        </button>
      </div>
      <button
        type="button"
        onClick={add}
        className="btn btn-primary detail-add-button"
      >
        <ShoppingCart size={16} /> Add to cart
      </button>
    </div>
  );
}
