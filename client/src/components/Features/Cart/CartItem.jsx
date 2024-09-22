import { IconTrash } from "@tabler/icons-react";
import useCartStore from "hooks/stores/useCartStore";
import React from "react";
import { formatThousand } from "utils";

export default function CartItem({
  cartItem,
  hasAction = false,
  showTopQty = false,
}) {
  const { addToCart, deleteCartItem } = useCartStore();

  const handleUpdateQuantity = (type) => {
    addToCart(cartItem?.product_id, 1, type);
  };

  return (
    <div>
      <div className="flex items-start gap-4">
        <div className="w-[100px] relative">
          <img
            src={cartItem?.product?.product_images?.[0]}
            className="w-[80px] h-[80px] rounded-xl object-cover object-center"
            alt=""
          />
          {showTopQty && (
            <span className="w-[25px] h-[25px] bg-error text-white rounded-full text-center flex justify-center items-center absolute -top-2 -right-2">
              {cartItem?.quantity}
            </span>
          )}
        </div>
        <div className="w-full flex flex-col gap-6">
          <div className="flex justify-between w-full">
            <div className="space-y-3">
              <p className="text-sm">{cartItem?.product?.title}</p>
              <p className="text-sm text-secondary">
                {cartItem?.product?.sale_price ? (
                  <>
                    <span className="text-error text-xs block mb-1">
                      <s>IDR {formatThousand(cartItem?.product?.price)}</s>
                    </span>
                    <span>
                      IDR {formatThousand(cartItem?.product?.sale_price)}
                    </span>
                  </>
                ) : (
                  <span>IDR {formatThousand(cartItem?.product?.price)}</span>
                )}
              </p>
            </div>
            <p className="text-sm">IDR {formatThousand(cartItem?.subtotal)}</p>
          </div>
          {hasAction && (
            <div className="flex items-center justify-between">
              <div className="inline-flex justify-start rounded-lg overflow-hidden border-2 border-black">
                <button
                  onClick={() => handleUpdateQuantity("decrease")}
                  className="p-1 px-3"
                >
                  -
                </button>
                <input
                  className="w-[40px] text-center focus:outline-none bg-black text-white font-semibold"
                  type="text"
                  value={cartItem?.quantity}
                  disabled
                />
                <button
                  onClick={() => handleUpdateQuantity("increase")}
                  className="p-1 px-3"
                >
                  +
                </button>
              </div>
              <button onClick={() => deleteCartItem(cartItem?.id)}>
                <IconTrash />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
