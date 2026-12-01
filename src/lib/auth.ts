"use server";
import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";
import { jwtDecode, JwtPayload } from "jwt-decode";
import { CustomJwtPayload } from "@/types/jwtpayload.type";
export async function getOurToken() {
  const token = (await cookies()).get("next-auth.session-token")?.value;
  const decodedToken = await decode({
    token: token,
    secret: process.env.AUTH_SECRET!,
  });

  return decodedToken!.token as string;
}
export async function getUserId() {
  const token = (await cookies()).get("next-auth.session-token")?.value;
  const decodedToken = await decode({
    token: token,
    secret: process.env.AUTH_SECRET!,
  });
  const payload = jwtDecode<CustomJwtPayload>(decodedToken!.token as string);
  return payload.id;
}
