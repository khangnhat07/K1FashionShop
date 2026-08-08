"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import SearchBar from "./Search/SearchBar";
import SearchOverlay from "./Search/SearchOverlay";

import {
  Bell,
  Home,
  ShoppingBagIcon,
  ShoppingCart,
  User,
} from "lucide-react";
import ShoppingCartIcon from "./ShoppingCartIcon";

const menu = ["NỮ", "NAM", "TRẺ EM", "EM BÉ"];

const Navbar = () => {
  const [openSearch, setOpenSearch] = useState(false);

  return (
    <>
      <nav className="flex w-full items-center justify-between border-b border-gray-200 px-4 py-3">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <Image
            src="/pics/K_logo.png"
            alt="K1 Fashion Logo"
            width={40}
            height={40}
          />

          <h1 className="whitespace-nowrap text-xl font-semibold">
            K1 Fashion
          </h1>
        </Link>

        {/* Menu */}
        <div className="hidden items-center gap-8 lg:flex">
          {menu.map((item) => (
            <Link
              key={item}
              href="/"
              className="font-medium transition hover:text-red-600"
            >
              {item}
            </Link>
          ))}
        </div>

        {/* Search */}
        <div className="mx-4 flex-1 max-w-[420px]">
          <SearchBar onOpen={() => setOpenSearch(true)} />
        </div>

        {/* Icons */}
        <div className="flex items-center gap-2 sm:gap-4">
          <Link href="/">
            <Home className="h-5 w-5 transition hover:text-red-600 sm:h-6 sm:w-6" />
          </Link>

            <ShoppingCartIcon className="h-5 w-5 transition hover:text-red-600 sm:h-6 sm:w-6"/>

          <Link href="/notifications">
            <Bell className="h-5 w-5 transition hover:text-red-600 sm:h-6 sm:w-6" />
          </Link>

          <Link href="/login">
            <User className="h-5 w-5 transition hover:text-red-600 sm:h-6 sm:w-6" />
          </Link>
        </div>
      </nav>

      {openSearch && (
        <SearchOverlay
          onClose={() => setOpenSearch(false)}
        />
      )}
    </>
  );
};

export default Navbar;