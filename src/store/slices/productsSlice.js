import { createSlice } from '@reduxjs/toolkit';
import productsData from "../../data/products.json";

const initialState = {
  items: productsData,   // FIXED: replaced defaultProducts
  filters: { 
    status: '', 
    category: '', 
    brand: '', 
    priceMin: '', 
    priceMax: '' 
  },
  search: '',
  sort: 'rating_desc'
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addProduct(state, action) {
      state.items.unshift(action.payload);
    },
    setFilters(state, action) {
      state.filters = { ...state.filters, ...action.payload };
    },
    setSearch(state, action) {
      state.search = action.payload;
    },
    setSort(state, action) {
      state.sort = action.payload;
    },
    resetFilters(state) {
      // FIXED: reset values safely
      state.filters = { status: '', category: '', brand: '', priceMin: '', priceMax: '' };
      state.search = '';
      state.sort = 'rating_desc';
    }
  }
});

export const { addProduct, setFilters, setSearch, setSort, resetFilters } = productsSlice.actions;
export default productsSlice.reducer;
