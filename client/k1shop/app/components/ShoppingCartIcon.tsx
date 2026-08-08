import { ShoppingBagIcon, ShoppingCart } from "lucide-react";
import Link from "next/link";
import React from "react";
type ShoppingCartIconProps = React.ComponentProps<typeof ShoppingCart>;
const ShoppingCartIcon = (props: ShoppingCartIconProps) => {
  const cartCount = 0;

  return (
    <Link href="/cart" className="relative inline-flex">
      <ShoppingCart {...props} />
      {cartCount > 0 && (
        <span
          className="absolute -top-2 -right-1 text-[11px] font-bold text-black"
        >
          {cartCount}
        </span>
      )}
    </Link>
  );
};

export default ShoppingCartIcon;
