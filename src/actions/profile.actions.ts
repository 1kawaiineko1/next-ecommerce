"use server";

import {
  newPasswordSchema,
  updateSchema,
  type NewPasswordSchemaType,
  type UpdateSchemaType,
} from "@/lib/schemas/auth.schema";
import {
  updateLoggedUserData,
  updateLoggedUserPassword,
} from "@/services/auth.services";

export async function saveLoggedUserData(formData: UpdateSchemaType) {
  const result = updateSchema.safeParse(formData);
  if (!result.success) {
    throw new Error("Invalid profile information.");
  }

  return updateLoggedUserData(result.data);
}

export async function saveLoggedUserPassword(
  formData: NewPasswordSchemaType,
) {
  const result = newPasswordSchema.safeParse(formData);
  if (!result.success) {
    throw new Error("Invalid password information.");
  }

  return updateLoggedUserPassword(result.data);
}
