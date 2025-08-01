import { createSlice} from '@reduxjs/toolkit';

const basketSlice = createSlice( {
  name: 'basketCount',
  initialState: {
    countItems:0
  },
  reducers: {
    addBasket: (state) => {
      state.countItems += 1;
    },
    removeBasket: (state) => {
      state.countItems -= 1;
    },
    clearCount: (state) => {
      state.countItems = 0;
    }
  }
});
export const { addBasket, removeBasket,clearCount } = basketSlice.actions;
export default  basketSlice.reducer ;
