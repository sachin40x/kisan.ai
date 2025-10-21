import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { api } from '../../services/api'

const initialState = {
  items: [],
  status: 'idle',
  error: null,
}

export const fetchInventory = createAsyncThunk('inventory/fetch', async () => {
  const res = await api.get('/inventory')
  return res.items
})

const slice = createSlice({
  name: 'inventory',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchInventory.pending, (state) => { state.status = 'loading' })
      .addCase(fetchInventory.fulfilled, (state, action) => { state.status = 'succeeded'; state.items = action.payload })
      .addCase(fetchInventory.rejected, (state, action) => { state.status = 'failed'; state.error = action.error.message })
  }
})

export default slice.reducer
