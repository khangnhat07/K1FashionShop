import CartItem from "./CartItem";

type Props = {
  onNext: () => void;
};


const cartItems = [
  {
    id: 1,
    name: "Nike Air Essentials Pullover",
    price: 69.9,
    size: "S",
    color: "Green",
    quantity: 1,
    image: "/pics/blackTee.png",
  },
  {
    id: 2,
    name: "Nike Dri Flex T-Shirt",
    price: 29.9,
    size: "M",
    color: "White",
    quantity: 1,
    image: "/pics/whitePants.png",
  },
];


const CartList = ({ onNext }: Props) => {
  return (
    <div className="rounded-xl border p-6 shadow-sm">

      <h2 className="mb-6 font-semibold">
        Cart Items
      </h2>


      <div className="space-y-6">

        {cartItems.map((item) => (
          <CartItem 
            key={item.id} 
            item={item} 
          />
        ))}

      </div>


      {/* Continue Button */}
      <button
        onClick={onNext}
        className="
          mt-6
          w-full
          rounded-lg
          bg-black
          py-3
          text-white
          transition
          hover:bg-gray-800
        "
      >
        Continue →
      </button>


    </div>
  );
};


export default CartList;