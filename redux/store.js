// /redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../redux/slice/counterSlice';
import tagReducer from '../redux/slice/tagSlice';
import cartReducer from '../redux/slice/cartSlice';


const store = configureStore({
  reducer: {
    counter: counterReducer,
    tag: tagReducer,
    cart: cartReducer, 
  },
});

export default store;
