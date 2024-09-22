import { IconShoppingCart } from "@tabler/icons-react";
import useCartStore from "hooks/stores/useCartStore";
import React from "react";
import { Link } from "react-router-dom";
import { formatThousand } from "utils";

export default function ProductCard({ product }) {
  const { addToCart } = useCartStore();

  return (
    <div className="space-y-2">
      <div className="image-wrapper rounded-[12px] overflow-hidden relative">
        <Link to={`/shop/${product?.slug}`}>
          <img src={product?.product_images[0]} alt="" />
        </Link>
        <button
          onClick={() => addToCart(product?.id, 1)}
          className="absolute top-5 right-5 btn btn-ghost"
        >
          <IconShoppingCart stroke={1} />
        </button>
      </div>
      <div className="text-center space-y-2 relative">
        <Link
          to={`/shop/${product?.slug}`}
          className="absolute w-full h-full top-0 left-0"
        ></Link>
        <p className="xl:text-lg">{product?.title}</p>
        <div>
          {product?.sale_price ? (
            <>
              <small className="text-sm text-error">
                <s>IDR {formatThousand(product?.price)}</s>
              </small>
              <p className="xl:text-2xl">
                IDR {formatThousand(product?.sale_price)}
              </p>
            </>
          ) : (
            <p className="xl:text-2xl">IDR {formatThousand(product?.price)}</p>
          )}
        </div>
        <p className="xl:text-lg text-secondary">{product?.excerpt}</p>
      </div>
    </div>
  );
}
