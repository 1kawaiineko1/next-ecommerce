import { AddressI } from "./address.type";
import { CartProductI } from "./cart.type";
import { UserI } from "./productDetails.type";

export interface OrderI {
  taxPrice: number;
  shippingPrice: number;
  totalOrderPrice: number;
  paymentMethodType: string;
  isPaid: boolean;
  isDelivered: boolean;
  _id: string;
  user: UserI;
  shippingAddress?: AddressI;
  cartItems: CartProductI[];
  paidAt: string;
  createdAt: string;
  updatedAt: string;
  id: number;
  __v: number;
}
