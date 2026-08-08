import { LucideIcon } from "lucide-react";
import z from "zod";

export type ProductType = {
  id: string | number;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  category: string;
  sizes: string[];
  colors: string[];
  images: Record<string, string>;
};
export type ProductsType = ProductType[];

export type CategoryType = {
  id: string | number;
  name: string;
  slug: string;
};
export type CategoriesType = CategoryType[];

export type HeroSlideType = {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  button: string;
};
export type HeroSlidesType=HeroSlideType[];

export type CollectionType = {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  slug: string;
};
export type CollectionsType = CollectionType[];

export type CartItemType = {
  id: number;
  name: string;
  price: number;
  size: string;
  color: string;
  quantity: number;
  image: string;
};

export type CartItemsType = CartItemType[];

export const shippingFormSchema = z.object({
  name: z.string().min(1,"Name is required"),

  email: z
    .string()
    .email("Invalid email")
    .min(1,"Email is required"),

  phone: z
    .string()
    .min(7)
    .max(10)
    .regex(/^\d+$/),

  address:z.string().min(1),

  city:z.string().min(1)
});


export type ShippingFormInputs =z.infer<typeof shippingFormSchema>;
