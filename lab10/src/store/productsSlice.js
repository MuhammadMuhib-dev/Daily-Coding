import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Q3: async thunk that fetches from our custom static API (public/products.json)
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (url = '/products.json', { rejectWithValue }) => {
    try {
      // small delay only so the loading state is visible in the demo
      await new Promise((resolve) => setTimeout(resolve, 800));
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      const contentType = response.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error('API did not return JSON (file not found).');
      }
      return await response.json();
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || action.error.message;
      });
  },
});

export default productsSlice.reducer;
