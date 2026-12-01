import * as z from "zod";

export const registerSchema = z
  .object({
    name: z
      .string()
      .nonempty("name is required")
      .min(3, "must be at least 3 characters long")
      .max(18, "must not be longer than 18"),

    email: z.email("email is not valid"),

    password: z
      .string()
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])[\S]{8,64}$/,
        "Password must be at least 8 characters long and include an uppercase letter, lowercase letter, number, and special character.",
      ),
    rePassword: z.string().nonempty("password confirmation is required"),
    phone: z
      .string()
      .nonempty("Phone is Required")
      .regex(
        /^01[0125][0-9]{8}$/,
        "Enter a valid Egyptian phone number (e.g. 01012345678)",
      ),
  })
  .refine(
    (data) => {
      return data.password === data.rePassword;
    },
    { path: ["rePassword"], message: "passwords do not match" },
  );
export const loginSchema = z.object({
  email: z.email("email is not valid"),

  password: z
    .string()
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])[\S]{8,64}$/,
      "Password must be at least 8 characters long and include an uppercase letter, lowercase letter, number, and special character.",
    ),
});

export const emailSchema = z.object({
  email: z.email("email is not valid"),
});
export const codeSchema = z.object({
  code: z.string().regex(/^\d{6}$/, "Please Enter a Valid Code"),
});

export const passwordSchema = z
  .object({
    newPassword: z
      .string()
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])[\S]{8,64}$/,
        "Password must be at least 8 characters long and include an uppercase letter, lowercase letter, number, and special character.",
      ),
    rePassword: z.string().nonempty("password confirmation is required"),
  })
  .refine(
    (data) => {
      return data.newPassword === data.rePassword;
    },
    { path: ["rePassword"], message: "passwords do not match" },
  );

export const newPasswordSchema = z
  .object({
    currentPassword: z.string().nonempty(),
    password: z
      .string()
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9])[\S]{8,64}$/,
        "Password must be at least 8 characters long and include an uppercase letter, lowercase letter, number, and special character.",
      ),
    rePassword: z.string().nonempty("password confirmation is required"),
  })
  .refine(
    (data) => {
      return data.password === data.rePassword;
    },
    { path: ["rePassword"], message: "passwords do not match" },
  );

export const updateSchema = z.object({
  name: z
    .string()
    .nonempty("name is required")
    .min(3, "must be at least 3 characters long")
    .max(18, "must not be longer than 18"),

  email: z.email("email is not valid"),
  phone: z
    .string()
    .nonempty("Phone is Required")
    .regex(
      /^01[0125][0-9]{8}$/,
      "Enter a valid Egyptian phone number (e.g. 01012345678)",
    ),
});

export type RegisterSchemaType = z.infer<typeof registerSchema>;
export type LoginSchemaType = z.infer<typeof loginSchema>;
export type EmailSchemaType = z.infer<typeof emailSchema>;
export type CodeSchemaType = z.infer<typeof codeSchema>;
export type PasswordSchemaType = z.infer<typeof passwordSchema>;
export type NewPasswordSchemaType = z.infer<typeof newPasswordSchema>;
export type UpdateSchemaType = z.infer<typeof updateSchema>;
