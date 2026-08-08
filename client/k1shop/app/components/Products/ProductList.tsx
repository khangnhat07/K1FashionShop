"use client";

import React from "react";
import Link from "next/link";
import ProductCard from "./ProductCard";
import { ProductsType } from "../../type";

type ProductListProps = {
  title?: string;
  category?: string;
  limit?: number;
  showViewAll?: boolean;
};

const products: ProductsType = [
  {
    id: 1,
    name: "Classic White T-Shirt",
    shortDescription: "A comfortable everyday cotton t-shirt.",
    description:
      "Made from 100% premium cotton, this classic white t-shirt offers a soft feel and a timeless design suitable for any occasion.",
    price: 29.99,
    category: "T-shirts",
    sizes: ["S", "M", "L", "XL"],
    colors: ["White", "Black", "Gray"],
    images: {
      White: "/pics/blackTee.png",
      Black: "/pics/blackTee.png",
      Gray: "/pics/blackTee.png",
    },
  },
  {
    id: 2,
    name: "Oversized Hoodie",
    shortDescription: "Warm oversized hoodie with modern fit.",
    description:
      "This oversized hoodie is made with a soft fleece interior, perfect for casual wear during cold weather.",
    price: 59.99,
    category: "Shirts",
    sizes: ["M", "L", "XL"],
    colors: ["Black", "Beige", "Navy"],
    images: {
      Black: "/pics/blackPolo.png",
      Beige: "/pics/blackPolo.png",
      Navy: "/pics/blackPolo.png",
    },
  },
  {
    id: 3,
    name: "Slim Fit Jeans",
    shortDescription: "Stylish slim fit denim jeans.",
    description:
      "Designed with stretch denim for maximum comfort while maintaining a modern slim silhouette.",
    price: 49.99,
    category: "Pants",
    sizes: ["30", "32", "34", "36"],
    colors: ["Blue", "Black"],
    images: {
      Blue: "/pics/whitePants.png",
      Black: "/pics/whitePants.png",
    },
  },
  {
    id: 4,
    name: "Leather Sneakers",
    shortDescription: "Minimalist leather sneakers.",
    description:
      "Premium leather sneakers featuring a lightweight rubber sole for everyday comfort.",
    price: 89.99,
    category: "Shoes",
    sizes: ["39", "40", "41", "42", "43"],
    colors: ["White", "Black"],
    images: {
      White: "/pics/whitePants.png",
      Black: "/pics/whitePants.png",
    },
  },
  {
    id: 5,
    name: "Summer Polo Shirt",
    shortDescription: "Breathable polo shirt for summer.",
    description:
      "Crafted with lightweight fabric that keeps you cool while maintaining a smart casual appearance.",
    price: 39.99,
    category: "Shirts",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Blue", "Green", "White"],
    images: {
      Blue: "/pics/whitePants.png",
      Green: "/pics/whitePants.png",
      White: "/pics/whitePants.png",
    },
  },
  {
    id: 6,
    name: "Cargo Pants",
    shortDescription: "Functional cargo pants with multiple pockets.",
    description:
      "Perfect for streetwear and outdoor activities, featuring durable fabric and spacious utility pockets.",
    price: 54.99,
    category: "Pants",
    sizes: ["M", "L", "XL"],
    colors: ["Khaki", "Black", "Olive"],
    images: {
      Khaki: "/pics/whitePants.png",
      Black: "/pics/whitePants.png",
      Olive: "/pics/whitePants.png",
    },
  },
];

const ProductList = ({
  title = "",
  category,
  limit,
  showViewAll = false,
}: ProductListProps) => {
  // Filter theo category
  const filteredProducts = category
    ? products.filter((product) => product.category === category)
    : products;

  // Giới hạn số lượng sản phẩm
  const displayProducts = limit
    ? filteredProducts.slice(0, limit)
    : filteredProducts;

  return (
    <section className="my-16">
      <div className="mb-10 flex items-center justify-between">
        <h2 className="text-3xl font-bold">{title}</h2>

        {showViewAll && (
          <Link
            href="/products"
            className="font-medium transition hover:underline"
          >
            View All →
          </Link>
        )}
      </div>

      {displayProducts.length === 0 ? (
        <div className="flex h-52 items-center justify-center rounded-xl border border-dashed">
          <p className="text-gray-500">No products found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {displayProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default ProductList;