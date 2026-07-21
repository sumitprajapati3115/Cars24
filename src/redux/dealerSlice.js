import { createSlice } from '@reduxjs/toolkit';

const dealerSlice = createSlice({
  name: 'dealer',
  initialState: { list: [] },
  reducers: {
    setDealers: (state, action) => {
      state.list = action.payload;
    },
  },
});

export const { setDealers } = dealerSlice.actions;
export default dealerSlice.reducer;
