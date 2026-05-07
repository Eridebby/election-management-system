import {
  createListenerMiddleware,
  createSlice,
  current,
  Middleware,
  PayloadAction,
} from "@reduxjs/toolkit";
import local from "@/utils/local";
import { CartItem } from "../api/_cart/models/GetCartItems";
import { IRootState } from ".";

const initialState: ICartState = (typeof window !== "undefined"
  ? local.getItem<ICartState>(local.keys.CART)
  : null) || { items: [] };

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<CartItem>) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id,
      );

      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
        existingItem.price = String(
          Number(existingItem.original_price) * existingItem.quantity,
        );
      } else {
        state.items.push(action.payload);
      }
    },
    removeCartItem: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    updateCartItemQuantity: (
      state,
      action: PayloadAction<{ id: number; quantity: number }>,
    ) => {
      const item = state.items.find((item) => item.id === action.payload.id);
      if (item) {
        item.quantity = action.payload.quantity;
        item.price = String(Number(item.original_price) * item.quantity);
      }
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const cartMiddleware = createListenerMiddleware<any>();

cartMiddleware.startListening({
  predicate: (action) => action.type.startsWith("cart/"),
  effect: (action, listenerApi) => {
    const state: IRootState = listenerApi.getState();
    local.setItem(local.keys.CART, state.cart);
  },
});

export const { addToCart, removeCartItem, updateCartItemQuantity, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;

interface ICartState {
  items: CartItem[];
}
