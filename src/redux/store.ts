import { configureStore } from "@reduxjs/toolkit";
import { CartReducer } from "./slices/cartSlice";
import { WishlistReducer } from "./slices/wishlistSlice";

export const store = configureStore({
  reducer: {
    cart: CartReducer,
    wishlist: WishlistReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatcher = typeof store.dispatch;
