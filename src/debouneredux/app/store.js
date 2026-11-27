import { configureStore } from '@reduxjs/toolkit';
import productsReducer from '../features/products/ProductsSlice';
import cartReducer from '../features/cart/CartSlice';
 import counterReducers from '../../testcounter/Countslice'

export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    counter:counterReducers
  },
});
