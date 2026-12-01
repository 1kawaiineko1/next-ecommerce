"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import {
  codeSchema,
  CodeSchemaType,
  EmailSchemaType,
  passwordSchema,
  PasswordSchemaType,
} from "@/lib/schemas/auth.schema";
import {
  forgotPassword,
  resetPassword,
  verifyResetCode,
} from "@/services/auth.services";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  Check,
  Eye,
  EyeOff,
  KeyRound,
  LockKeyhole,
  Mail,
  Shield,
  ShieldHalf,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

export default function NewPassword() {
  const [email, setEmail] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = useForm<PasswordSchemaType>({
    mode: "all",
    defaultValues: {
      newPassword: "",
      rePassword: "",
    },
    resolver: zodResolver(passwordSchema),
  });

  useEffect(() => {
    setEmail(sessionStorage.getItem("resetEmail") ?? "");
  }, []);

  async function handleNewPassword(values: PasswordSchemaType) {
    try {
      const response = await resetPassword(email, values);
      if (response.statusMsg === "success") {
        toast.success(response.message);
        router.push("/new-password");
      } else {
        toast.error(response.message ?? "Unable to send a reset code.");
      }
    } catch (error) {
      console.error("Forgot password request failed:", error);
      toast.error("Unable to send a reset code. Please try again.");
    }
  }

  return (
    <main className="w-full px-4 py-8 sm:py-12 xl:px-0 xl:py-0">
      <section
        aria-labelledby="forgot-password-heading"
        className="mx-auto w-full max-w-[616px] rounded-2xl border border-slate-100 bg-white px-6 py-8 shadow-[0_12px_30px_rgba(15,23,42,0.08)] sm:px-10 sm:py-10 lg:px-12 lg:py-12"
      >
        <header className="text-center">
          <Link
            aria-label="FreshCart home"
            className="inline-block text-[30px] font-bold leading-tight tracking-tight"
            href="/"
          >
            <span className="text-[#0aad4e]">Fresh</span>
            <span className="text-[#21313c]">Cart</span>
          </Link>
          <h1
            className="mt-4 text-2xl font-bold tracking-tight text-[#21313c]"
            id="forgot-password-heading"
          >
            Create New Password
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Your new password must be different from previous passwords
          </p>
        </header>

        <ol
          aria-label="Password reset progress"
          className="mx-auto mt-8 flex w-full max-w-[272px] items-center justify-between"
        >
          <li aria-current="step" className="flex items-center">
            <span className="flex size-10 items-center justify-center rounded-full bg-[#16a34a] text-white ring-4 ring-[#dcfce7]">
              <Check aria-hidden="true" className="size-4" strokeWidth={2.5} />
              <span className="sr-only">Enter email address</span>
            </span>
          </li>
          <li aria-hidden="true" className="h-px flex-1 bg-[#16a34a]" />
          <li className="flex items-center">
            <span className="flex size-10 items-center justify-center rounded-full bg-[#16a34a] text-white">
              <Check aria-hidden="true" className="size-4" />
              <span className="sr-only">Confirm reset code</span>
            </span>
          </li>
          <li aria-hidden="true" className="h-px flex-1 bg-[#16a34a]" />
          <li className="flex items-center">
            <span className="flex size-10 items-center justify-center rounded-full bg-[#16a34a] text-white">
              <LockKeyhole aria-hidden="true" className="size-4" />
              <span className="sr-only">
                Choose a new password, current step
              </span>
            </span>
          </li>
        </ol>

        <form
          className="mt-8 space-y-6"
          onSubmit={handleSubmit(handleNewPassword)}
        >
          <Controller
            control={control}
            name="newPassword"
            render={({ field, fieldState }) => (
              <Field className="gap-2" data-invalid={fieldState.invalid}>
                <div className="flex items-center justify-between gap-3">
                  <FieldLabel
                    className="text-xs font-semibold text-[#21313c]"
                    htmlFor={field.name}
                  >
                    New Password
                  </FieldLabel>
                </div>
                <div className="relative">
                  <LockKeyhole
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
                  />
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    autoComplete="current-password"
                    className="h-10 rounded-lg border-slate-200 bg-white pl-10 pr-10 text-sm shadow-none placeholder:text-slate-400 focus-visible:border-[#0aad4e] focus-visible:ring-[#0aad4e]/20"
                    id={field.name}
                    placeholder="Enter new password"
                    type={showPassword ? "text" : "password"}
                  />
                  <button
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    onClick={() => setShowPassword((visible) => !visible)}
                    type="button"
                  >
                    {showPassword ? (
                      <EyeOff aria-hidden="true" className="size-4" />
                    ) : (
                      <Eye aria-hidden="true" className="size-4" />
                    )}
                  </button>
                </div>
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
              <Field className="gap-2" data-invalid={fieldState.invalid}>
                <div className="flex items-center justify-between gap-3">
                  <FieldLabel
                    className="text-xs font-semibold text-[#21313c]"
                    htmlFor={field.name}
                  >
                    Confirm Password
                  </FieldLabel>
                </div>
                <div className="relative">
                  <LockKeyhole
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
                  />
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    autoComplete="current-password"
                    className="h-10 rounded-lg border-slate-200 bg-white pl-10 pr-10 text-sm shadow-none placeholder:text-slate-400 focus-visible:border-[#0aad4e] focus-visible:ring-[#0aad4e]/20"
                    id={field.name}
                    placeholder="Confirm new password"
                    type={showPassword ? "text" : "password"}
                  />
                  <button
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                    onClick={() => setShowPassword((visible) => !visible)}
                    type="button"
                  >
                    {showPassword ? (
                      <EyeOff aria-hidden="true" className="size-4" />
                    ) : (
                      <Eye aria-hidden="true" className="size-4" />
                    )}
                  </button>
                </div>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />

          <Button
            className="h-[52px] w-full rounded-xl bg-[#16a34a] text-base font-semibold text-white shadow-[0_6px_12px_rgba(22,163,74,0.2)] hover:bg-[#15803d]"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? <Spinner /> : "Reset Password"}
          </Button>
        </form>
      </section>
    </main>
  );
}
