"use client";

import React, { useState } from "react";


type Props = {
  onPay: () => void;
};


const PaymentForm = ({ onPay }: Props) => {

  const [method, setMethod] = useState("cod");


  const handleSubmit = () => {
    console.log("Payment method:", method);

    onPay();
  };


  return (

    <div
      className="
      rounded-xl
      border
      bg-white
      p-6
      shadow-sm
      "
    >

      <h2 className="mb-6 text-lg font-semibold">
        Payment Method
      </h2>



      <div className="space-y-4">


        {/* COD */}
        <label
          className="
          flex
          cursor-pointer
          items-center
          gap-3
          rounded-lg
          border
          p-4
          "
        >

          <input
            type="radio"
            name="payment"
            value="cod"
            checked={method === "cod"}
            onChange={(e)=>setMethod(e.target.value)}
          />


          <div>
            <p className="font-medium">
              Cash On Delivery
            </p>

            <p className="text-sm text-gray-500">
              Pay when your order arrives
            </p>
          </div>

        </label>




        {/* Bank */}
        <label
          className="
          flex
          cursor-pointer
          items-center
          gap-3
          rounded-lg
          border
          p-4
          "
        >

          <input
            type="radio"
            name="payment"
            value="bank"
            checked={method === "bank"}
            onChange={(e)=>setMethod(e.target.value)}
          />


          <div>
            <p className="font-medium">
              Bank Transfer
            </p>

            <p className="text-sm text-gray-500">
              Transfer money before delivery
            </p>
          </div>

        </label>




        {/* Momo */}
        <label
          className="
          flex
          cursor-pointer
          items-center
          gap-3
          rounded-lg
          border
          p-4
          "
        >

          <input
            type="radio"
            name="payment"
            value="momo"
            checked={method === "momo"}
            onChange={(e)=>setMethod(e.target.value)}
          />


          <div>
            <p className="font-medium">
              MoMo
            </p>

            <p className="text-sm text-gray-500">
              Pay using MoMo wallet
            </p>
          </div>

        </label>


      </div>



      {/* Pay Button */}

      <button
        onClick={handleSubmit}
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
        Pay Now
      </button>


    </div>

  );
};


export default PaymentForm;