"use client";

import StaticRegister from "@/components/common/StaticRegister";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { registerSchema, RegisterSchemaType } from "@/lib/schemas/auth.schema";
import { signupUser } from "@/services/auth.services";
import { faFacebook, faGoogle } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserRoundPlus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

export default function Register() {
  const router = useRouter();
  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = useForm<RegisterSchemaType>({
    mode: "all",
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
    },
    resolver: zodResolver(registerSchema),
  });

  const password = useWatch({ control, name: "password" }) ?? "";
  const passwordStrength = [
    password.length >= 8,
    /[a-z]/.test(password),
    /[A-Z]/.test(password),
    /\d/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length;
  const strengthLabel =
    passwordStrength < 3 ? "Weak" : passwordStrength < 5 ? "Good" : "Strong";
  const strengthColor =
    passwordStrength < 3
      ? "bg-rose-400"
      : passwordStrength < 5
        ? "bg-amber-400"
        : "bg-[#0aad4e]";

  async function handleUserRegister(values: RegisterSchemaType) {
    try {
      const response = await signupUser(values);
      if (response.message === "success") {
        toast.success("account created successfully");
        router.push("/login");
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : "Unable to create your account. Please try again.",
      );
    }
  }

  return (
    <main className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-start gap-12 px-4 py-16 lg:grid-cols-2 ">
      <StaticRegister />

      <section
        aria-labelledby="register-heading"
        className="w-full rounded-2xl border border-slate-100 bg-white shadow-lg  py-10 px-6 space-y-2"
      >
        <header className=" text-center  gap-2">
          <h2
            className="font-heading text-3xl font-semibold  text-[#364153]"
            id="register-heading"
          >
            Create Your Account
          </h2>
          <p className="mt-1 text-base text-[#364153] font-medium">
            Start your fresh journey with us today
          </p>
        </header>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 py-8">
          <button
            className="py-2 px-4 rounded-lg border border-[#D1D5DC] bg-white text-sm font-medium text-[#344054] shadow-none hover:bg-slate-50"
            onClick={() => toast.info("Google sign-up is not configured yet.")}
            type="button"
          >
            <FontAwesomeIcon icon={faGoogle} className="text-[#E7000B] mr-2" />
            <span className="text-base text-[#101828] font-semibold">
              Google
            </span>
          </button>
          <button
            className="py-2 px-4 rounded-lg border border-[#D1D5DC] bg-white text-sm font-medium text-[#344054] shadow-none hover:bg-slate-50"
            onClick={() =>
              toast.info("Facebook sign-up is not configured yet.")
            }
            type="button"
          >
            <FontAwesomeIcon
              icon={faFacebook}
              className="text-[#155DFC] mr-2"
            />
            <span className="text-base text-[#101828] font-semibold">
              Facebook
            </span>
          </button>
        </div>

        <div className="flex items-center gap-3 text-xs text-[#475467] ">
          <span aria-hidden="true" className="h-px flex-1 bg-slate-200" />
          <span className="text-base font-medium">or</span>
          <span aria-hidden="true" className="h-px flex-1 bg-slate-200" />
        </div>

        <form
          className="space-y-7 py-2"
          onSubmit={handleSubmit(handleUserRegister)}
        >
          <Controller
            control={control}
            name="name"
            render={({ field, fieldState }) => (
              <Field className="gap-1.5" data-invalid={fieldState.invalid}>
                <FieldLabel
                  className="text-base font-medium text-[#364153] gap-0"
                  htmlFor={field.name}
                >
                  Name<span aria-hidden="true">*</span>
                </FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  autoComplete="name"
                  className="py-2.25 px-3 rounded-md border border-[#99A1AF66] bg-white text-base placeholder:text-base font-medium shadow-none placeholder:font-medium placeholder:text-[#36415380] focus-visible:border-[#0aad4e] focus-visible:ring-[#0aad4e]/20"
                  id={field.name}
                  placeholder="Ali"
                  type="text"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            control={control}
            name="email"
            render={({ field, fieldState }) => (
              <Field className="gap-1.5" data-invalid={fieldState.invalid}>
                <FieldLabel
                  className="text-base font-medium text-[#364153] gap-0"
                  htmlFor={field.name}
                >
                  Email<span aria-hidden="true">*</span>
                </FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  autoComplete="email"
                  className="py-2.25 px-3 rounded-md border border-[#99A1AF66] bg-white text-base placeholder:text-base font-medium shadow-none placeholder:font-medium placeholder:text-[#36415380] focus-visible:border-[#0aad4e] focus-visible:ring-[#0aad4e]/20"
                  id={field.name}
                  placeholder="ali@example.com"
                  type="email"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            control={control}
            name="password"
            render={({ field, fieldState }) => (
              <Field className="gap-1.5" data-invalid={fieldState.invalid}>
                <FieldLabel
                  className="text-base font-medium text-[#364153] gap-0"
                  htmlFor={field.name}
                >
                  Password<span aria-hidden="true">*</span>
                </FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  autoComplete="new-password"
                  className="py-2.25 px-3 rounded-md border border-[#99A1AF66] bg-white text-base placeholder:text-base font-medium shadow-none placeholder:font-medium placeholder:text-[#36415380] focus-visible:border-[#0aad4e] focus-visible:ring-[#0aad4e]/20"
                  id={field.name}
                  placeholder="create a strong password"
                  type="password"
                />
                <div className="flex items-center gap-2">
                  <div
                    aria-label={`Password strength: ${strengthLabel}`}
                    className="flex flex-1 gap-1"
                  >
                    {Array.from({ length: 3 }, (_, index) => (
                      <span
                        aria-hidden="true"
                        className={`h-1 flex-1 rounded-full ${
                          passwordStrength > index * 2
                            ? strengthColor
                            : "bg-slate-200"
                        }`}
                        key={index}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] text-[#475467]">
                    {strengthLabel}
                  </span>
                </div>
                <p className="text-[11px] text-[#667085]">
                  Must be at least 8 characters with numbers and symbols
                </p>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            control={control}
            name="rePassword"
            render={({ field, fieldState }) => (
              <Field className="gap-1.5" data-invalid={fieldState.invalid}>
                <FieldLabel
                  className="text-base font-medium text-[#364153] gap-0"
                  htmlFor={field.name}
                >
                  Confirm Password<span aria-hidden="true">*</span>
                </FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  autoComplete="new-password"
                  className="py-2.25 px-3 rounded-md border border-[#99A1AF66] bg-white text-base placeholder:text-base font-medium shadow-none placeholder:font-medium placeholder:text-[#36415380] focus-visible:border-[#0aad4e] focus-visible:ring-[#0aad4e]/20"
                  id={field.name}
                  placeholder="confirm your password"
                  type="password"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Controller
            control={control}
            name="phone"
            render={({ field, fieldState }) => (
              <Field className="gap-1.5" data-invalid={fieldState.invalid}>
                <FieldLabel
                  className="text-base font-medium text-[#364153] gap-0"
                  htmlFor={field.name}
                >
                  Phone Number<span aria-hidden="true">*</span>
                </FieldLabel>
                <Input
                  {...field}
                  aria-invalid={fieldState.invalid}
                  autoComplete="tel"
                  className="py-2.25 px-3 rounded-md border border-[#99A1AF66] bg-white text-base placeholder:text-base font-medium shadow-none placeholder:font-medium placeholder:text-[#36415380] focus-visible:border-[#0aad4e] focus-visible:ring-[#0aad4e]/20"
                  id={field.name}
                  placeholder="+1 234 567 8900"
                  type="tel"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <label className="flex items-center gap-2 text-base leading-relaxed text-[#364153]">
            <input
              className="size-4 shrink-0 accent-[#0aad4e]"
              name="terms"
              required
              type="checkbox"
            />
            <span>
              I agree to the{" "}
              <span className="font-medium text-[#16A34A]">
                Terms of Service
              </span>{" "}
              and{" "}
              <span className="font-medium text-[#16A34A]">Privacy Policy</span>
              <span aria-hidden="true" className="whitespace-nowrap">
                {" "}
                *
              </span>
            </span>
          </label>

          <Button
            className="h-10 w-full rounded-lg bg-[#16A34A] text-base font-semibold text-white shadow-md hover:bg-[#078f42]"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? (
              <Spinner />
            ) : (
              <>
                <UserRoundPlus aria-hidden="true" className="size-4" />
                Create My Account
              </>
            )}
          </Button>
        </form>

        <div className="pt-10 border-t border-[#D1D5DC4D] text-center text-base font-medium text-[#475467]">
          Already have an account?{" "}
          <Link className=" text-[#16A34A] hover:underline" href="/login">
            Sign In
          </Link>
        </div>
      </section>
    </main>
  );
}
