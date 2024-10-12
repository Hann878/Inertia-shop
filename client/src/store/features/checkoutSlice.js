import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  selectedShippingMethod: null,
  selectedUserAddress: null,
  shippingCost: 0,
  shippingMethods: [],
  shippingMethodLoading: false,
};

export const checkoutSlice = createSlice({
  name: "checkout",
  initialState,
  reducers: {
    setSelectedShippingMethod: (state, action) => {
      state.selectedShippingMethod = action.payload;
    },
    setSelectedUserAddress: (state, action) => {
      state.selectedUserAddress = action.payload;
    },
    setShippingCost: (state, action) => {
      state.shippingCost = action.payload;
    },
    setShippingMethods: (state, action) => {
      state.shippingMethods = action.payload;
    },
    setShippingMethodLoading: (state, action) => {
      state.shippingMethodLoading = action.payload;
    },
  },
});

export const {
  setSelectedShippingMethod,
  setSelectedUserAddress,
  setShippingCost,
  setShippingMethods,
  setShippingMethodLoading,
} = checkoutSlice.actions;

export default checkoutSlice.reducer;
