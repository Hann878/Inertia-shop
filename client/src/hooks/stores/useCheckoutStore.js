import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { performCheckout } from "services/order.services";
import {
  setSelectedShippingMethod,
  setSelectedUserAddress,
  setShippingCost as setShippingCostAction,
  setShippingMethods as setShippingMethodsAction,
  setShippingMethodLoading as setShippingMethodLoadingAction,
} from "store/features/checkoutSlice";

export default function useCheckoutStore() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const checkoutState = useSelector((state) => state.checkout);

  const setShippingUserAddress = (userAddress) => {
    dispatch(setSelectedUserAddress(userAddress));
  };

  const setShippingMethod = (shippingMethod) => {
    dispatch(setSelectedShippingMethod(shippingMethod));
  };

  const setShippingCost = (shippingCost) => {
    dispatch(setShippingCostAction(shippingCost));
  };

  const setShippingMethods = (shippingMethods) => {
    dispatch(setShippingMethodsAction(shippingMethods));
  };

  const setShippingMethodLoading = (loading) => {
    dispatch(setShippingMethodLoadingAction(loading));
  };

  const handleCheckout = async () => {
    try {
      const { selectedUserAddress, selectedShippingMethod } = checkoutState;
      const response = await performCheckout({
        user_address_id: selectedUserAddress?.id,
        shipping_method: {
          name: selectedShippingMethod?.service_name,
          code: selectedShippingMethod?.service_code,
          service_name: selectedShippingMethod?.name,
          cost: selectedShippingMethod?.cost,
          etd: selectedShippingMethod?.etd,
        },
      });
      navigate(`/checkout/success/${response?.data?.order_code}`);
    } catch (error) {
      console.log(error);
    }
  };

  return {
    ...checkoutState,
    handleCheckout,
    setShippingUserAddress,
    setShippingMethod,
    setShippingCost,
    setShippingMethods,
    setShippingMethodLoading,
  };
}
