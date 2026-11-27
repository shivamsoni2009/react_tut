import { createSlice } from '@reduxjs/toolkit';

const initialProducts = [
  { id: 1, title: 'iPhone', price: 999, category: 'electronics' },
  { id: 2, title: 'Shoes', price: 199, category: 'clothing' },
  { id: 3, title: 'Watch', price: 299, category: 'electronics' },
  { id: 4, title: 'Laptop', price: 1299, category: 'electronics' },
];

const productsSlice = createSlice({
  name: 'products',
  initialState: {
    items: initialProducts,
    filteredItems: initialProducts,
    searchQuery: '',
    selectedCategory: 'all',
  },
  reducers: {
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
      state.filteredItems = filterProducts(state);
    },
    setCategory: (state, action) => {
      state.selectedCategory = action.payload;
      state.filteredItems = filterProducts(state);
    },
  },
});

function filterProducts(state) {
  let filtered = state.items;
  
  if (state.searchQuery) {
    filtered = filtered.filter(product =>
      product.title.toLowerCase().includes(state.searchQuery.toLowerCase())
    );
  }
  
  if (state.selectedCategory !== 'all') {
    filtered = filtered.filter(product => product.category === state.selectedCategory);
  }
  
  return filtered;
}

export const { setSearchQuery, setCategory } = productsSlice.actions;
export default productsSlice.reducer;
