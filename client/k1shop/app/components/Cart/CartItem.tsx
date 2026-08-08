import Image from "next/image";
import { Trash2 } from "lucide-react";
import { CartItemType } from "../../type";


type CartItemProps = {
  item: CartItemType;
};


const CartItem = ({ item }: CartItemProps) => {
  return (
    <div className="flex items-center justify-between">

      <div className="flex gap-4">

        <div className="relative h-24 w-24 bg-gray-100">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-contain"
          />
        </div>


        <div>

          <h3 className="font-medium">
            {item.name}
          </h3>

          <p className="text-sm text-gray-500">
            Quantity: {item.quantity}
          </p>

          <p className="text-sm text-gray-500">
            Size: {item.size}
          </p>

          <p className="text-sm text-gray-500">
            Color: {item.color}
          </p>


          <p className="mt-2 font-semibold">
            ${item.price}
          </p>

        </div>

      </div>


      <button
        className="
          rounded-full
          bg-gray-100
          p-2
          hover:bg-red-100
        "
      >
        <Trash2 size={16}/>
      </button>

    </div>
  );
};


export default CartItem;