import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/axios";
import { logout } from "./authSlice";

// Works whether the API sends flat fields or a nested product.
export const line = (i) => ({
  id: i.product_id ?? i.product?.id ?? i.product,
  name: i.product_name ?? i.product?.name ?? "Product",
  image: i.image_url ?? i.product?.image_url,
  price: Number(i.price ?? i.product?.price ?? 0),
  quantity: i.quantity,
});

export const fetchCart = createAsyncThunk("cart/fetch", async () => {
  const res = await api.get("/cart");
  return res.data.items ?? [];
});

export const addToCart = createAsyncThunk(
  "cart/add",
  async ({ product_id, quantity }, { dispatch, rejectWithValue }) => {
    try {
      await api.post("/cart", { product_id, quantity });
      await dispatch(fetchCart());
    } catch (err) {
      return rejectWithValue(
        err.response?.data?.detail || JSON.stringify(err.response?.data) || err.message
      );
    }
  }
);

export const updateItem = createAsyncThunk(
  "cart/update",
  async ({ product_id, quantity }, { dispatch }) => {
    await api.patch(`/cart/${product_id}`, { quantity });
    await dispatch(fetchCart());
  }
);

export const removeItem = createAsyncThunk(
  "cart/remove",
  async (product_id, { dispatch }) => {
    await api.delete(`/cart/${product_id}`);
    await dispatch(fetchCart());
  }
);

const cartSlice = createSlice({
  name: "cart",
  initialState: { items: [], error: "" },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchCart.fulfilled, (s, a) => {
      s.items = a.payload;
    })
      .addCase(addToCart.rejected, (s, a) => {
        s.error = a.payload || "Could not add to cart";
      })
      .addCase(addToCart.pending, (s) => {
        s.error = "";
      })
      .addCase(logout, (s) => {
        s.items = [];
      });
  },
});

export default cartSlice.reducer;