import Image from "next/image";
import Link from "next/link";
import { Star, Check } from "lucide-react";
import { toast } from "sonner";
import { useAppDispatch } from "@/lib/hooks";
import { addToCart } from "@/features/cart/cartSlice";
import type { Product } from "@/types/product";
import { getProductImage } from "@/lib/referenceImages";

export default function ProductCard({ product }: { product: Product }) {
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
    <Link href={`/products/${product.id}`}>
      <article className="product-card">
        <div className="product-image-wrap">
          <Image
            src={getProductImage(product)}
            alt={product.title}
            width={420}
            height={360}
            className="product-image"
            sizes="(max-width:680px) 46vw,(max-width:1000px) 30vw,22vw"
          />
          {product.rating >= 4.7 && (
            <span className="top-rated">Top rated</span>
          )}
        </div>
        <div className="product-info">
          <div className="product-meta">
            <span className="tag">{product.category}</span>
            <span className="rating">
              <Star size={11} fill="currentColor" /> {product.rating.toFixed(2)}
            </span>
          </div>
          <h3>{product.title}</h3>
          <div className="product-bottom">
            <strong className="price">₹{product.price.toFixed(2)}</strong>
            <button
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                add();
              }}
              className="add-cart-button"
            >
              Add to cart
            </button>
          </div>
        </div>
      </article>
    </Link>
  );
}
