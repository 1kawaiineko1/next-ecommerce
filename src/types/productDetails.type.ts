import { ProductBrandI } from "./brand.type";
import { ProductCategoryI } from "./category.type";
import { SubcategoryI } from "./subCategories.type";

export interface ProductDetailsI {
  sold: number;
  images: string[];
  subcategory: SubcategoryI[];
  ratingsQuantity: number;
  _id: string;
  title: string;
  slug: string;
  description: string;
  quantity: number;
  price: number;
  priceAfterDiscount: number;
  imageCover: string;
  category: ProductCategoryI;
  brand: ProductBrandI;
  ratingsAverage: number;
  createdAt: string;
  updatedAt: string;
  __v: number;
  reviews: ReviewI[];
  id: string;
}

export interface ReviewI {
  _id: string;
  review: string;
  rating: number;
  product: string;
  user: UserI;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface UserI {
  _id: string;
  name: string;
}
