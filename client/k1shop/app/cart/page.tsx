"use client";

import { useState } from "react";

import CartList from "../components/Cart/CartList";
import CartSummary from "../components/Cart/CartSummary";
import CheckoutSteps from "../components/Cart/CheckoutSteps";
import ShippingForm from "../components/Cart/ShippingForm";
import PaymentForm from "../components/Cart/PaymentForm";

const CartPage = () => {
  const [step, setStep] = useState(1);

  const handleNextStep = () => {
    setStep((prev) => prev + 1);
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-8 text-center text-2xl font-semibold">
        Your Shopping Cart
      </h1>

      <CheckoutSteps step={step} />

      <div
        className="
        mt-10
        grid
        gap-8
        lg:grid-cols-[1.5fr_1fr]
        "
      >
        {/* LEFT */}

        <div>
          {step === 1 && <CartList onNext={handleNextStep} />}

          {step === 2 && <ShippingForm onNext={handleNextStep} />}

          {step === 3 && (
            <PaymentForm
              onPay={() => {
                console.log("Create order");
                // gọi API tạo order ở đây
              }}
            />
          )}
        </div>

        {/* RIGHT */}

        <CartSummary />
      </div>
    </main>
  );
};

export default CartPage;
