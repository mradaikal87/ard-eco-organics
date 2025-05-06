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
        existingItem.quantity += action.payload.quantity; 
      } else {
        state.items.push(action.payload);
      }
    },
  },
});

export const { addToCart } = cartSlice.actions;

export const selectCartItems = (state) => state?.cart?.items;

export default cartSlice?.reducer;

//localStorage version

// import { createSlice } from '@reduxjs/toolkit';

// const loadCartFromLocalStorage = () => {
//   try {
//     const serializedCart = localStorage.getItem('cart');
//     return serializedCart ? JSON.parse(serializedCart) : [];
//   } catch (e) {
//     console.warn('Error loading cart from localStorage', e);
//     return [];
//   }
// };

// const saveCartToLocalStorage = (cart) => {
//   try {
//     const serializedCart = JSON.stringify(cart);
//     localStorage.setItem('cart', serializedCart);
//   } catch (e) {
//     console.warn('Error saving cart to localStorage', e);
//   }
// };

// const cartSlice = createSlice({
//   name: 'cart',
//   initialState: {
//     items: loadCartFromLocalStorage(),
//   },
//   reducers: {
//     addToCart: (state, action) => {
//       const existingItem = state.items.find(item => item?.title === action.payload.title);
//       if (existingItem) {
//         existingItem.quantity += action.payload.quantity;
//       } else {
//         state.items.push(action.payload);
//       }
//       saveCartToLocalStorage(state.items);
//     },
//     // Optional: clearCart or removeItem can also save to localStorage
//   },
// });

// export const { addToCart } = cartSlice.actions;
// export const selectCartItems = (state) => state?.cart?.items;
// export default cartSlice.reducer;
