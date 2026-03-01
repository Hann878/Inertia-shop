import { useDispatch, useSelector } from "react-redux";
import {
  createCart,
  deleteCart,
  getCart,
  updateCart,
} from "../../services/cart.services";
import { setCart } from "../../store/features/cartSlice";
import useAuthStore from "./useAuthStore";
import { toast } from "sonner";
import { useUI } from "contexts/UIProvider";
import { useMemo } from "react";

export default function useCartStore() {
  const dispatch = useDispatch();
  const { isLoggedIn } = useAuthStore();
  const cartState = useSelector((state) => state.cart);
  const { setToggleCart } = useUI();

  const subtotal = useMemo(() => {
    return cartState?.cart?.reduce((acc, item) => acc + item?.subtotal, 0);
  }, [cartState?.cart]);

  console.log(subtotal);

  const setCartItems = (items) => {
    dispatch(setCart(items));
  };

  const addToCart = async (productId, quantity, type = "increase") => {
    if (!isLoggedIn) {
      toast.error("Please login first!");
      window.location.href = "/auth/login";
    }
    const foundInCart = cartState?.cart?.find(
      (item) => item.product_id == productId
    );
    if (foundInCart) {
      let nextQuantity = foundInCart?.quantity;
      if (type == "increase") {
        nextQuantity = foundInCart?.quantity + quantity;
      } else {
        nextQuantity = foundInCart?.quantity - quantity;
      }
      await updateCart(foundInCart?.id, {
        quantity: nextQuantity,
      });
      toast.success("Updated to Cart", {
        position: "top-center",
      });
    } else {
      await createCart({ product_id: productId, quantity });
      toast.success("Added to Cart", {
        position: "top-center",
      });
    }
    await getLatestCart();
    setToggleCart(true);
  };

  const getLatestCart = async () => {
    const response = await getCart();
    setCartItems(response?.data);
  };

  const deleteCartItem = async (id) => {
    await deleteCart(id);
    await getLatestCart();
    toast.success("Deleted from cart");
  };

  return {
    ...cartState,
    setCartItems,
    addToCart,
    deleteCartItem,
    subtotal,
  };
}
