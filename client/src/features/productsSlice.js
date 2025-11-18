import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

const api = import.meta.env.VITE_API_BASE || 'http://localhost:5000'

export const fetchProducts = createAsyncThunk('products/fetchAll', async () => {
  const res = await axios.get(`${api}/api/products`)
  return res.data
})

export const fetchProductById = createAsyncThunk('products/fetchById', async (id) => {
  const res = await axios.get(`${api}/api/products/${id}`)
  return res.data
})

const productsSlice = createSlice({
  name: 'products',
  initialState: { items: [], selected: null, status: 'idle' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => { state.status = 'loading' })
      .addCase(fetchProducts.fulfilled, (state, action) => { state.status = 'succeeded'; state.items = action.payload })
      .addCase(fetchProducts.rejected, (state) => { state.status = 'failed' })
      .addCase(fetchProductById.pending, (state) => { state.status = 'loading'; state.selected = null })
      .addCase(fetchProductById.fulfilled, (state, action) => { state.status = 'succeeded'; state.selected = action.payload })
      .addCase(fetchProductById.rejected, (state) => { state.status = 'failed'; state.selected = null })
  }
})

export default productsSlice.reducer
