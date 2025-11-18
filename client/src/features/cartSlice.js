import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const api = import.meta.env.VITE_API_BASE || 'http://localhost:5000'

export const fetchCart = createAsyncThunk('cart/fetch', async () => {
  const res = await axios.get(`${api}/api/cart`)
  return res.data
})

export const addToCart = createAsyncThunk('cart/add', async ({ productId, quantity }) => {
  const res = await axios.post(`${api}/api/cart`, { productId, quantity })
  return res.data
})

export const removeFromCart = createAsyncThunk('cart/remove', async (id) => {
  const res = await axios.delete(`${api}/api/cart/${id}`)
  return res.data
})

export const updateQuantity = createAsyncThunk('cart/updateQuantity', async ({ id, quantity }) => {
  const res = await axios.patch(`${api}/api/cart/${id}`, { quantity })
  return res.data
})

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [], status: 'idle' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (s) => { s.status = 'loading' })
      .addCase(fetchCart.fulfilled, (s, a) => { s.status = 'succeeded'; s.items = a.payload })
      .addCase(fetchCart.rejected, (s) => { s.status = 'failed' })
      .addCase(addToCart.fulfilled, (s, a) => { s.items = a.payload })
      .addCase(removeFromCart.fulfilled, (s, a) => { s.items = a.payload })
      .addCase(updateQuantity.fulfilled, (s, a) => { s.items = a.payload })
  }
})

export default cartSlice.reducer
