import { createSlice } from '@reduxjs/toolkit';

const tagSlice = createSlice({
  name: 'tag',
  initialState: {
    value: '',
  },
  reducers: {
    setTag: (state, action) => {
      state.value = action.payload;
    },
  },
});

export const { setTag } = tagSlice.actions;
export default tagSlice.reducer;
