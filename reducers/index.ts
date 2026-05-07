import { configureStore } from "@reduxjs/toolkit"
import cartReducer, { cartMiddleware } from "./cartReducer"

const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(cartMiddleware.middleware),
})

export default store
export type IRootState = ReturnType<typeof store.getState>
