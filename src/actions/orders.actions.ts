"use server";

import { getOurToken, getUserId } from "@/lib/auth";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export async function getUserOrders() {
  const userId = await getUserId();
  const response = await fetch(`${baseUrl}/api/v1/orders/user/${userId}`);
  const data = await response.json();
  return data;
}
