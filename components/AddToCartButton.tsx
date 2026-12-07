import { Check, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { addToCart } from "@/features/cart/cartSlice";
import { useAppDispatch } from "@/lib/hooks";
import type { Product } from "@/types/product";
export default function AddToCartButton({ product }: { product: Product }) {
  const dispatch = useAppDispatch();
  function add() {
    dispatch(addToCart(product));
    toast.custom(
      (id) => (
        <div className="shop-toast">
          <span className="shop-toast-check">
            <Check size={18} />
          </span>
          <div>
            <strong>Added to cart</strong>
            <p>{product.title} × 1</p>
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
    <button onClick={add} className="btn btn-primary">
      <ShoppingCart size={16} /> Add to cart
    </button>
  );
}
