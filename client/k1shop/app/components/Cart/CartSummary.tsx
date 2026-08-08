const CartSummary = () => {
  return (
    <div
      className="
h-fit
rounded-xl
border
p-6
shadow-sm
"
    >
      <h2 className="mb-6 font-semibold">Cart Details</h2>

      <div className="space-y-4 text-sm">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>$169.70</span>
        </div>

        <div className="flex justify-between text-red-500">
          <span>Discount (10%)</span>
          <span>-$10</span>
        </div>

        <div className="flex justify-between">
          <span>Shipping Fee</span>
          <span>$10</span>
        </div>

        <hr />

        <div
          className="
flex
justify-between
font-semibold
"
        >
          <span>Total</span>
          <span>$169.70</span>
        </div>
      </div>
    </div>
  );
};

export default CartSummary;
