"use client";

import { useSearchParams } from "next/navigation";
import Categories from "../components/Home/Categories";
import ProductList from "../components/Products/ProductList";

const ProductPage = () => {
  const searchParams = useSearchParams();

  const category = searchParams.get("category") ?? undefined;

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">

      {/* Categories */}
      <Categories />

      {/* Header */}
      <div className="mt-12 mb-8 flex flex-col gap-4 border-b pb-5 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <h1 className="text-3xl font-bold">
            {category
              ? category.replace("-", " ").replace(/\b\w/g, c => c.toUpperCase())
              : "All Products"}
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Discover our newest fashion collection.
          </p>
        </div>

        {/* Sort */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-gray-500">
            Sort by
          </span>

          <select
            className="rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none transition focus:border-black"
          >
            <option>Newest</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Name (A-Z)</option>
          </select>
        </div>
      </div>

      {/* Products */}
      <ProductList category={category} />

    </main>
  );
};

export default ProductPage;