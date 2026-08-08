"use client";

import React from "react";
import { CategoriesType } from "../../type";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export const categories: CategoriesType = [
  {
    id: 1,
    name: "T-Shirts",
    slug: "T-shirts",
  },
  {
    id: 2,
    name: "Pants",
    slug: "Pants",
  },
  {
    id: 3,
    name: "Shoes",
    slug: "Shoes",
  },
  {
    id: 4,
    name: "Bags",
    slug: "Bags",
  },
  {
    id: 5,
    name: "Watches",
    slug: "Watches",
  },
  {
    id: 6,
    name: "Accessories",
    slug: "Accessories",
  },
];

const Categories = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const selectedCategory = searchParams.get("category");

  const handleChange = (slug?: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (slug) {
      params.set("category", slug);
    } else {
      params.delete("category");
    }

    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <section className="py-10">
      <h2 className="mb-6 text-center text-2xl font-bold">
        Shop by Category
      </h2>

      <div className="flex flex-wrap items-center justify-center gap-3">
        {/* All */}

        <button
          onClick={() => handleChange()}
          className={`
            rounded-full
            border
            px-6
            py-3
            text-sm
            font-medium
            transition-all
            duration-300
            hover:-translate-y-0.5
            hover:shadow-md
            ${
              selectedCategory === null
                ? "bg-black text-white border-black"
                : "bg-white border-gray-300 text-gray-700 hover:border-black hover:text-black"
            }
          `}
        >
          All
        </button>

        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => handleChange(category.slug)}
            className={`
              rounded-full
              border
              px-6
              py-3
              text-sm
              font-medium
              transition-all
              duration-300
              hover:-translate-y-0.5
              hover:shadow-md
              ${
                selectedCategory === category.slug
                  ? "bg-black text-white border-black"
                  : "bg-white border-gray-300 text-gray-700 hover:border-black hover:text-black"
              }
            `}
          >
            {category.name}
          </button>
        ))}
      </div>
    </section>
  );
};

export default Categories;