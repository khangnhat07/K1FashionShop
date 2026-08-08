"use client";
import Hero from "./components/Hero";
import Categories from "./components/Home/Categories";
import ProductList from "./components/Products/ProductList";
import HeroSlider from "./components/Home/HeroSliders";
import Collections from "./components/Home/Collections";
import { useSearchParams } from "next/navigation";

export default function Home() {
  const searchParams = useSearchParams();

  const category = searchParams.get("category") ?? undefined;
  return (
    <>
      {/* Full Width */}
      <HeroSlider />

      {/* Container */}
      <section className="mx-auto max-w-7xl px-4">
        <Categories />

        <ProductList
          title={"Featured Products"}
          category={category}
          limit={8}
          showViewAll
        />
      </section>
      <Collections />
    </>
  );
}
