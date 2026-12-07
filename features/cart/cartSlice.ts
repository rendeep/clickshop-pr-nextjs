import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CartItem, Product } from "@/types/product";
interface CartState {
  items: CartItem[];
}
const initialState: CartState = { items: [] };
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<Product>) {
      const existing = state.items.find(
        (item) => item.id === action.payload.id,
      );
      if (existing) existing.quantity += 1;
      else state.items.push({ ...action.payload, quantity: 1 });
    },
    addQuantity(
      state,
      action: PayloadAction<{ product: Product; quantity: number }>,
    ) {
      const { product, quantity } = action.payload;
      const existing = state.items.find((item) => item.id === product.id);
      if (existing) existing.quantity += quantity;
      else state.items.push({ ...product, quantity });
    },
    decreaseQuantity(state, action: PayloadAction<number>) {
      const item = state.items.find((product) => product.id === action.payload);
      if (!item) return;
      item.quantity -= 1;
      if (item.quantity <= 0)
        state.items = state.items.filter(
          (product) => product.id !== action.payload,
        );
    },
    removeFromCart(state, action: PayloadAction<number>) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    clearCart(state) {
      state.items = [];
    },
    setCart(state, action: PayloadAction<CartItem[]>) {
      state.items = action.payload;
    },
  },
});
export const {
  addToCart,
  addQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
  setCart,
} = cartSlice.actions;
export default cartSlice.reducer;
