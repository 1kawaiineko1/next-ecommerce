import * as z from "zod";

export const addressSchema = z.object({
  name: z.string().nonempty("Name is Required"),
  details: z.string().nonempty("Details are Required"),
  phone: z
    .string()
    .nonempty("Phone is Required")
    .regex(
      /^01[0125][0-9]{8}$/,
      "Enter a valid Egyptian phone number (e.g. 01012345678)",
    ),
  city: z.string().nonempty("City is Required"),
});
export type AddressSchemaType = z.infer<typeof addressSchema>;
