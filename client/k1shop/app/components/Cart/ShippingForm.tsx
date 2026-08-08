"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  shippingFormSchema,
  ShippingFormInputs,
} from "@/app/type";


type Props = {
  onNext: () => void;
};


const ShippingForm = ({ onNext }: Props) => {


  const {
    register,
    handleSubmit,
    formState:{
      errors
    }
  } = useForm<ShippingFormInputs>({
    resolver: zodResolver(shippingFormSchema),
  });



  const onSubmit = (data: ShippingFormInputs)=>{
    console.log(data);
    onNext();
  };



  return (

    <form
      onSubmit={handleSubmit(onSubmit)}
      className="
      rounded-xl
      border
      bg-white
      p-8
      shadow-sm
      "
    >


      <h2 className="mb-8 text-xl font-semibold">
        Shipping Address
      </h2>



      <div className="space-y-6">



        {/* Name */}

        <div>

          <label className="
          mb-2
          block
          text-sm
          text-gray-500
          ">
            Name
          </label>


          <input
            {...register("name")}
            placeholder="John Doe"
            className="
            w-full
            border-b
            border-gray-300
            py-2
            text-sm
            outline-none
            focus:border-black
            "
          />


          {
            errors.name &&
            <p className="mt-1 text-xs text-red-500">
              {errors.name.message}
            </p>
          }

        </div>





        {/* Email */}

        <div>

          <label className="
          mb-2
          block
          text-sm
          text-gray-500
          ">
            Email
          </label>


          <input
            {...register("email")}
            placeholder="john.doe@example.com"
            className="
            w-full
            border-b
            border-gray-300
            py-2
            text-sm
            outline-none
            focus:border-black
            "
          />


          {
            errors.email &&
            <p className="mt-1 text-xs text-red-500">
              {errors.email.message}
            </p>
          }

        </div>






        {/* Phone */}

        <div>

          <label className="
          mb-2
          block
          text-sm
          text-gray-500
          ">
            Phone
          </label>


          <input
            {...register("phone")}
            placeholder="Phone number"
            className="
            w-full
            border-b
            border-gray-300
            py-2
            text-sm
            outline-none
            focus:border-black
            "
          />


          {
            errors.phone &&
            <p className="mt-1 text-xs text-red-500">
              {errors.phone.message}
            </p>
          }

        </div>







        {/* Address */}

        <div>

          <label className="
          mb-2
          block
          text-sm
          text-gray-500
          ">
            Address
          </label>


          <input
            {...register("address")}
            placeholder="123 Main St, Anytown"
            className="
            w-full
            border-b
            border-gray-300
            py-2
            text-sm
            outline-none
            focus:border-black
            "
          />


          {
            errors.address &&
            <p className="mt-1 text-xs text-red-500">
              {errors.address.message}
            </p>
          }

        </div>







        {/* City */}

        <div>

          <label className="
          mb-2
          block
          text-sm
          text-gray-500
          ">
            City
          </label>


          <input
            {...register("city")}
            placeholder="Anytown"
            className="
            w-full
            border-b
            border-gray-300
            py-2
            text-sm
            outline-none
            focus:border-black
            "
          />


          {
            errors.city &&
            <p className="mt-1 text-xs text-red-500">
              {errors.city.message}
            </p>
          }

        </div>




      </div>





      <button
        type="submit"
        className="
        mt-8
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



    </form>

  );

};


export default ShippingForm;