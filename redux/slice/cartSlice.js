import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
  },
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.items.find(item => item?.title === action.payload.title);
      if (existingItem) {
        existingItem.quantity += action.payload.quantity; // Update quantity if item exists
      } else {
        state.items.push(action.payload); // Add new item to cart
      }
    },
    // You can add more reducers for removeFromCart, clearCart, etc.
  },
});

// Export the action to add an item to the cart
export const { addToCart } = cartSlice.actions;

// Selector to get cart items
export const selectCartItems = (state) => state?.cart?.items;

// Export the reducer to be used in the store
export default cartSlice?.reducer; // Ensure this is exporting the reducer
