import { getLoggedUserCart } from "@/actions/cart.actions";
import { CartDataI } from "@/types/cart.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const cartAction = createAsyncThunk<CartDataI>(
  "cart/getLoggedUserCart",
  async () => {
    const response = await getLoggedUserCart();

    return response;
  },
);

interface CartState {
  cart: CartDataI | null;
}

const initialState: CartState = {
  cart: null,
};

export const CartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(cartAction.pending, (state, action) => {});
    builder.addCase(cartAction.fulfilled, (state, action) => {
      state.cart = action.payload;
    });
    builder.addCase(cartAction.rejected, (state, action) => {});
  },
});
export const CartReducer = CartSlice.reducer;
export const {} = CartSlice.actions;
