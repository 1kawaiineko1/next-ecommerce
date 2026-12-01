"use server";
import { getOurToken } from "@/lib/auth";
import { AddressSchemaType } from "@/lib/schemas/address.schema";


const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export async function getLoggedUserAddresses() {
  const token = await getOurToken();
  const response = await fetch(`${baseUrl}/api/v1/addresses`, {
    headers: {
      token: token,
      "content-type": "application/json",
    },
  });
  const data = await response.json();
  return data;
}
export async function getSpecificAddress(addressId: string) {
  const token = await getOurToken();
  const response = await fetch(`${baseUrl}/api/v1/addresses/${addressId}`, {
    headers: {
      token: token,
      "content-type": "application/json",
    },
  });
  const data = await response.json();
  return data;
}
export async function removeAddress(addressId: string) {
  const token = await getOurToken();
  const response = await fetch(`${baseUrl}/api/v1/addresses/${addressId}`, {
    method: "DELETE",
    headers: {
      token: token,
      "content-type": "application/json",
    },
  });
  const data = await response.json();
  return data;
}
export async function addAddress(formData: AddressSchemaType) {
  const token = await getOurToken();
  const response = await fetch(`${baseUrl}/api/v1/addresses`, {
    method: "POST",
    body: JSON.stringify({ formData }),
    headers: {
      token: token,
      "content-type": "application/json",
    },
  });
  const data = await response.json();
  return data;
}
