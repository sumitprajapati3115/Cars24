import { createSlice } from '@reduxjs/toolkit';

const carSlice = createSlice({
  name: 'cars',
  initialState: [],
  reducers: {
    setCars: (state, action) => action.payload,
  },
});

export const { setCars } = carSlice.actions;
export default carSlice.reducer;
