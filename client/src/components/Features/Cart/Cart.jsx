import { IconX } from "@tabler/icons-react";
import React from "react";
import CartItem from "./CartItem";
import { useUI } from "contexts/UIProvider";
import { Link } from "react-router-dom";
import useCartStore from "hooks/stores/useCartStore";
import Empty from "components/UI/Empty";
import { formatThousand } from "utils";

export default function Cart() {
  const { cart, subtotal } = useCartStore();
  const { toggleCart, setToggleCart } = useUI();

  return (
    <>
      <div
        className={[
          "fixed top-0 w-[500px] h-full bg-white p-8 z-[99] transition-all",
          toggleCart ? "right-0" : "right-[-100%]",
        ].join(" ")}
      >
        <div className="relative h-full">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl">Cart</h2>
            <button onClick={() => setToggleCart(false)}>
              <IconX />
            </button>
          </div>
          <div className="cart-items mt-4 space-y-6 max-h-[630px] overflow-y-scroll pr-6">
            {cart?.map((cartItem) => {
              return <CartItem cartItem={cartItem} hasAction />;
            })}
            {cart?.length === 0 && <Empty title="No Cart Items added..." />}
          </div>
          <div className="absolute w-full bottom-0 space-y-4">
            <div className="flex items-center justify-between text-lg">
              <p>Sub Total</p>
              <p className="font-medium">IDR {formatThousand(subtotal)}</p>
            </div>
            <Link
              disabled={cart?.length === 0}
              to="/checkout"
              onClick={() => {
                setToggleCart(false);
              }}
              className="btn btn-primary btn-block"
            >
              Proceed to Checkout
            </Link>
            <p className="text-center text-sm">
              Taxes and shipping will be calculated at checkout
            </p>
          </div>
        </div>
      </div>
      <div
        onClick={() => setToggleCart(false)}
        className={[
          "fixed inset-0 bg-black/60 transitiona-ll",
          toggleCart ? "opacity-100 z-[98]" : "opacity-0 z-[-99]",
        ].join(" ")}
      ></div>
    </>
  );
}
