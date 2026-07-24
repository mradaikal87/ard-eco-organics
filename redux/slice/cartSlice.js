// import { createSlice } from '@reduxjs/toolkit';

// const cartSlice = createSlice({
//   name: 'cart',
//   initialState: {
//     items: [],
//   },
//   reducers: {
//     addToCart: (state, action) => {
//       const existingItem = state.items.find(item => item?.title === action.payload.title);
//       if (existingItem) {
//         existingItem.quantity += action.payload.quantity; 
//       } else {
//         state.items.push(action.payload);
//       }
//     },
//     removeFromCart: (state, action) => {
//       state.items = state.items.filter(item => item.title !== action.payload.title);
//     },
//   },
// });

// export const { addToCart, removeFromCart } = cartSlice.actions;

// export const selectCartItems = (state) => state?.cart?.items;

// export default cartSlice?.reducer;


import { createSlice } from '@reduxjs/toolkit';

// Load from localStorage
const loadCartFromLocalStorage = () => {
  if (typeof window !== 'undefined') {
    try {
      const serializedCart = localStorage.getItem('cart');
      return serializedCart ? JSON.parse(serializedCart) : [];
    } catch (e) {
      console.warn('Error loading cart from localStorage', e);
      return [];
    }
  }
  return [];
};

// Save to localStorage
const saveCartToLocalStorage = (cart) => {
  if (typeof window !== 'undefined') {
    try {
      const serializedCart = JSON.stringify(cart);
      localStorage.setItem('cart', serializedCart);
    } catch (e) {
      console.warn('Error saving cart to localStorage', e);
    }
  }
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: loadCartFromLocalStorage(),
  },
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.items.find(item => item?.title === action.payload.title);
      if (existingItem) {
        existingItem.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }
      saveCartToLocalStorage(state.items);
    },
    removeSingleItem: (state, action) => {
      const itemIndex = state.items.findIndex((item) => item.title === action.payload.title);
      if (itemIndex >= 0) {
        if (state.items[itemIndex].quantity > 1) {
          state.items[itemIndex].quantity -= 1;
        } else {
          state.items = state.items.filter(item => item.title !== action.payload.title);
        }
        saveCartToLocalStorage(state.items);
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.title !== action.payload.title);
      saveCartToLocalStorage(state.items);
    },
    clearCart: (state) => {
      state.items = [];
      if (typeof window !== 'undefined') {
        localStorage.removeItem('cart');
      }
    },
    setCart: (state, action) => {
      state.items = action.payload;
      saveCartToLocalStorage(state.items);
    }
  },
});

export const { addToCart, removeSingleItem, removeFromCart, clearCart, setCart } = cartSlice.actions;

export const selectCartItems = (state) => state.cart.items;

export default cartSlice.reducer;



