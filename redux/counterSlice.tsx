import { createSlice } from '@reduxjs/toolkit';

interface counterState {
  value: number;
  total: number;
}

const initialState: counterState = {
  value: 0,
  total: 0,
};

const counterSlice = createSlice({
  name: 'counter',
  initialState,
  reducers: {
    increment: state => {
      if (state.value < 107) {
        state.value += 1;
      } else {
        state.value = 0;
        state.total += 1;
      }
    },
    decrement: state => {
      if (state.value > 0) state.value -= 1;
    },
    reset: state => {
      state.value = 0;
    },
    setFromStorage: (state, action) => {
      state.value = action.payload.value;
      state.total = action.payload.total;
    },
  },
});

export const { increment, decrement, reset, setFromStorage } =
  counterSlice.actions;

export default counterSlice.reducer;
