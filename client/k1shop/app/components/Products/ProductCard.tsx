
"use client";
import Image from "next/image";

import { ShoppingCart, Heart } from "lucide-react";
import { useState } from "react";
import { ProductType } from "../../type";

type Props = {
  product: ProductType;
};

const ProductCard = ({ product }: Props) => {
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);

  return (
    <div className="group rounded-2xl border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* IMAGE */}

      <div className="relative aspect-[3/4] overflow-hidden rounded-t-2xl bg-gray-100">

        <Image
          src={product.images[selectedColor]}
          alt={product.name}
          fill
          className="object-contain p-6 transition duration-300 group-hover:scale-105"
        />

        <button
          className="
          absolute
          top-3
          right-3
          rounded-full
          bg-white
          p-2
          shadow
          "
        >
          <Heart size={18} />
        </button>

      </div>

      {/* CONTENT */}

      <div className="space-y-4 p-5">

        <div>

          <h3 className="font-semibold text-lg">

            {product.name}

          </h3>

          <p className="mt-2 text-sm text-gray-500 line-clamp-2">

            {product.shortDescription}

          </p>

        </div>

        {/* SIZE + COLOR */}

        <div className="flex justify-between">

          <div>

            <p className="mb-1 text-xs text-gray-500">

              Size

            </p>

            <select className="rounded-md border px-3 py-1 text-sm">

              {product.sizes.map((size) => (

                <option key={size}>{size}</option>

              ))}

            </select>

          </div>

          <div>

            <p className="mb-1 text-xs text-gray-500">

              Color

            </p>

            <div className="flex gap-2">

              {product.colors.map((color) => (

                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`h-5 w-5 rounded-full border-2 ${
                    selectedColor === color
                      ? "border-black"
                      : "border-gray-300"
                  }`}
                  style={{ backgroundColor: color }}
                />

              ))}

            </div>

          </div>

        </div>

        {/* PRICE */}

        <div className="flex items-center justify-between">

          <span className="text-xl font-bold">

            ${product.price.toFixed(2)}

          </span>

          <button
            className="
            flex
            items-center
            gap-2
            rounded-lg
            bg-black
            px-4
            py-2
            text-sm
            text-white
            transition
            hover:bg-gray-800
            "
          >
            <ShoppingCart size={16} />

            Add to Cart

          </button>

        </div>

      </div>

    </div>
  );
};

export default ProductCard;