"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import {
  codeSchema,
  CodeSchemaType,
  EmailSchemaType,
} from "@/lib/schemas/auth.schema";
import { forgotPassword, verifyResetCode } from "@/services/auth.services";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowLeft,
  Check,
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

export default function ConfirmCode() {
  const [email, setEmail] = useState("");

  const router = useRouter();
  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = useForm<CodeSchemaType>({
    mode: "all",
    defaultValues: {
      code: "",
    },
    resolver: zodResolver(codeSchema),
  });

  useEffect(() => {
    setEmail(sessionStorage.getItem("resetEmail") ?? "");
  }, []);

  async function handleCodeConfirm(values: CodeSchemaType) {
    try {
      const response = await verifyResetCode(values);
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
  async function resendCode() {
    try {
      const response = await forgotPassword(email);
      if (response.statusMsg === "success") {
        toast.success(response.message);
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
            Check Your Email
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Enter the 6-digit code sent to {email}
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
              <KeyRound
                aria-hidden="true"
                className="size-4"
                fill="currentColor"
              />
              <span className="sr-only">Confirm reset code, current step</span>
            </span>
          </li>
          <li aria-hidden="true" className="h-px flex-1 bg-slate-200" />
          <li className="flex items-center">
            <span className="flex size-10 items-center justify-center rounded-full bg-slate-100 text-slate-400">
              <LockKeyhole
                aria-hidden="true"
                className="size-4"
                fill="currentColor"
              />
              <span className="sr-only">Choose a new password</span>
            </span>
          </li>
        </ol>

        <form
          className="mt-8 space-y-6"
          onSubmit={handleSubmit(handleCodeConfirm)}
        >
          <Controller
            control={control}
            name="code"
            render={({ field, fieldState }) => (
              <Field className="gap-2" data-invalid={fieldState.invalid}>
                <FieldLabel
                  className="text-sm font-semibold text-[#21313c]"
                  htmlFor={field.name}
                >
                  Verification Code
                </FieldLabel>
                <div className="relative">
                  <ShieldHalf
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400"
                  />
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    className="h-[52px] rounded-xl border-slate-200 bg-white pl-12 font-medium text-2xl shadow-none placeholder:text-slate-400 focus-visible:border-[#0aad4e] focus-visible:ring-[#0aad4e]/20 placeholder:text-center placeholder:text-2xl placeholder:tracking-[12px] placeholder:font-medium"
                    id={field.name}
                    placeholder="••••••"
                  />
                </div>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <div className="mt-6 text-center  items-center  text-sm font-medium text-[#6A7282] ">
            Didn't receive the code? 
            <Button
              variant={"ghost"}
              className={"text-[#16A34A]"}
              onClick={resendCode}
            >
              Resend Code
            </Button>
          </div>
          <Button
            className="h-[52px] w-full rounded-xl bg-[#16a34a] text-base font-semibold text-white shadow-[0_6px_12px_rgba(22,163,74,0.2)] hover:bg-[#15803d]"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting ? <Spinner /> : "Verify Code"}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Link
            className="inline-flex items-center gap-2 text-sm font-medium text-[#6A7282] hover:underline"
            href="/confirm-email"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Change email address
          </Link>
        </div>
      </section>
    </main>
  );
}
