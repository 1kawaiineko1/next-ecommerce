import { getOurToken } from "@/lib/auth";
import {
  CodeSchemaType,
  EmailSchemaType,
  LoginSchemaType,
  NewPasswordSchemaType,
  PasswordSchemaType,
  RegisterSchemaType,
  UpdateSchemaType,
} from "@/lib/schemas/auth.schema";

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

export async function signupUser(formData: RegisterSchemaType) {
  const response = await fetch(`${baseUrl}/api/v1/auth/signup`, {
    method: "POST",
    body: JSON.stringify(formData),
    headers: { "content-type": "application/json" },
  });
  const data = await response.json();
  return data;
}
export async function signinUser(formData: LoginSchemaType) {
  const response = await fetch(`${baseUrl}/api/v1/auth/signin`, {
    method: "POST",
    body: JSON.stringify(formData),
    headers: { "content-type": "application/json" },
  });
  const data = await response.json();
  return data;
}
export async function forgotPassword(formData: EmailSchemaType | string) {
  const response = await fetch(`${baseUrl}/api/v1/auth/forgotPasswords`, {
    method: "POST",
    body: JSON.stringify(formData),
    headers: { "content-type": "application/json" },
  });
  const data = await response.json();
  return data;
}

export async function verifyResetCode(code: CodeSchemaType) {
  const response = await fetch(`${baseUrl}/api/v1/auth/verifyResetCode`, {
    method: "POST",
    body: JSON.stringify(code),
    headers: { "content-type": "application/json" },
  });
  const data = await response.json();
  return data;
}
export async function resetPassword(
  email: string,
  newPassword: PasswordSchemaType,
) {
  const response = await fetch(`${baseUrl}/api/v1/auth/resetPassword`, {
    method: "PUT",
    body: JSON.stringify({
      email,
      newPassword,
    }),
    headers: { "content-type": "application/json" },
  });
  const data = await response.json();
  return data;
}

export async function updateLoggedUserPassword(
  formData: NewPasswordSchemaType,
) {
  const token = await getOurToken();
  const response = await fetch(`${baseUrl}/api/v1/users/changeMyPassword`, {
    method: "PUT",
    body: JSON.stringify(formData),
    headers: {
      token: token,
      "content-type": "application/json",
    },
  });
  const data = await response.json();
  return data;
}


export async function updateLoggedUserData(
  formData: UpdateSchemaType,
) {
  const token = await getOurToken();
  const response = await fetch(`${baseUrl}/api/v1/users/updateMe/`, {
    method: "PUT",
    body: JSON.stringify(formData),
    headers: {
      token: token,
      "content-type": "application/json",
    },
  });
  const data = await response.json();
  return data;
}
