import { getLoggedUserWishlist } from "@/actions/wishlist.actions";

import { WishListDataI } from "@/types/wishlist.type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const wishlistAction = createAsyncThunk<WishListDataI>(
  "wishlist/getLoggedUserWishlist",
  async () => {
    const response = await getLoggedUserWishlist();

    return response;
  },
);

interface WishlistState {
  wishlist: WishListDataI | null;
}

const initialState: WishlistState = {
  wishlist: null,
};

export const WishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(wishlistAction.pending, (state, action) => {});
    builder.addCase(wishlistAction.fulfilled, (state, action) => {
      state.wishlist = action.payload;
    });
    builder.addCase(wishlistAction.rejected, (state, action) => {});
  },
});
export const WishlistReducer = WishlistSlice.reducer;
export const {} = WishlistSlice.actions;
