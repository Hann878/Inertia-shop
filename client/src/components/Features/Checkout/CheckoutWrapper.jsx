import React, { useEffect } from "react";
import OrderedItems from "./OrderedItems";
import DataLabel from "components/UI/DataLabel";
import useCartStore from "hooks/stores/useCartStore";
import { formatThousand } from "utils";
import { calculateShippingCost } from "services/rajaongkir.services";
import useCheckoutStore from "hooks/stores/useCheckoutStore";

export default function CheckoutWrapper({ children }) {
  const { cart, subtotal } = useCartStore();
  const {
    selectedUserAddress,
    setShippingMethods,
    setShippingMethodLoading,
    selectedShippingMethod,
  } = useCheckoutStore();

  useEffect(() => {
    if (selectedUserAddress) {
      const calculateShippingCostFromRajaOngkir = async () => {
        setShippingMethodLoading(true);
        const response = await calculateShippingCost(
          selectedUserAddress?.shipping_city_id
        );
        const newShippingMethods = response?.data
          ?.map((shippingMethodItem) => {
            const { service_code, service_name } = shippingMethodItem;
            return shippingMethodItem?.services?.map((service) => {
              return {
                ...service,
                service_code,
                service_name,
              };
            });
          })
          .flat();
        setShippingMethods(newShippingMethods);
        setShippingMethodLoading(false);
      };
      calculateShippingCostFromRajaOngkir();
    }
  }, [selectedUserAddress]);

  const tax = subtotal * 0.11;
  const shippingCost = selectedShippingMethod?.cost ?? 0;
  const total = subtotal + tax + shippingCost;

  return (
    <div className="custom-container py-12 ">
      <h1 className="text-3xl mb-12">Checkout</h1>
      <div className="grid grid-cols-[60%_1fr] gap-12">
        <div className="space-y-8">{children}</div>

        <div className="sticky top-0">
          <div className="space-y-8">
            <OrderedItems cartItems={cart} />
            <div className="space-y-4">
              <DataLabel
                label="Subtotal"
                value={`IDR ${formatThousand(subtotal)}`}
              />
              <DataLabel
                label="Shipping"
                value={`IDR ${formatThousand(shippingCost)}`}
              />
              <DataLabel
                label="Tax (11%)"
                value={`IDR ${formatThousand(tax)}`}
              />
              <DataLabel
                label="Total"
                value={`IDR ${formatThousand(total)}`}
                labelClassName="text-xl"
                valueClassName="text-xl font-semibold"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
