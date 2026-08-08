type CheckoutStepsProps = {
  step: number;
};

const CheckoutSteps = ({ step }: CheckoutStepsProps) => {
  return (
    <div className="flex justify-center gap-10">

      <div
        className={`flex items-center gap-2 ${
          step === 1 ? "text-black" : "text-gray-400"
        }`}
      >
        <span className="rounded-full bg-black px-3 py-1 text-white">
          1
        </span>

        Shopping Cart
      </div>


      <div
        className={`flex items-center gap-2 ${
          step === 2 ? "text-black" : "text-gray-400"
        }`}
      >
        <span className="rounded-full bg-black px-3 py-1 text-white">
          2
        </span>

        Shipping Address
      </div>


      <div
        className={`flex items-center gap-2 ${
          step === 3 ? "text-black" : "text-gray-400"
        }`}
      >
        <span className="rounded-full bg-black px-3 py-1 text-white">
          3
        </span>

        Payment Method
      </div>

    </div>
  );
};

export default CheckoutSteps;