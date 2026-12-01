"use client";

import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { emailSchema, EmailSchemaType } from "@/lib/schemas/auth.schema";
import { forgotPassword } from "@/services/auth.services";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, KeyRound, LockKeyhole, Mail } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

export default function ForgetPassword() {
  const router = useRouter();
  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = useForm<EmailSchemaType>({
    mode: "all",
    defaultValues: {
      email: "",
    },
    resolver: zodResolver(emailSchema),
  });

  async function handleForgotPassword(values: EmailSchemaType) {
    try {
      const response = await forgotPassword(values);
      if (response.statusMsg === "success") {
        sessionStorage.setItem("resetEmail", values.email);
        toast.success(response.message);
        router.push("/confirm-code");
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
            Forgot Password?
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            No worries, we&apos;ll send you a reset code
          </p>
        </header>

        <ol
          aria-label="Password reset progress"
          className="mx-auto mt-8 flex w-full max-w-[272px] items-center justify-between"
        >
          <li aria-current="step" className="flex items-center">
            <span className="flex size-10 items-center justify-center rounded-full bg-[#16a34a] text-white ring-4 ring-[#dcfce7]">
              <Mail aria-hidden="true" className="size-4" strokeWidth={2.5} />
              <span className="sr-only">Enter email address, current step</span>
            </span>
          </li>
          <li aria-hidden="true" className="h-px flex-1 bg-slate-200" />
          <li className="flex items-center">
            <span className="flex size-10 items-center justify-center rounded-full bg-slate-100 text-slate-400">
              <KeyRound
                aria-hidden="true"
                className="size-4"
                fill="currentColor"
              />
              <span className="sr-only">Confirm reset code</span>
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
          onSubmit={handleSubmit(handleForgotPassword)}
        >
          <Controller
            control={control}
            name="email"
            render={({ field, fieldState }) => (
              <Field className="gap-2" data-invalid={fieldState.invalid}>
                <FieldLabel
                  className="text-sm font-semibold text-[#21313c]"
                  htmlFor={field.name}
                >
                  Email Address
                </FieldLabel>
                <div className="relative">
                  <Mail
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400"
                  />
                  <Input
                    {...field}
                    aria-invalid={fieldState.invalid}
                    autoComplete="email"
                    className="h-[52px] rounded-xl border-slate-200 bg-white pl-12 text-base shadow-none placeholder:text-slate-400 focus-visible:border-[#0aad4e] focus-visible:ring-[#0aad4e]/20"
                    id={field.name}
                    placeholder="Enter your email address"
                    type="email"
                  />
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
            {isSubmitting ? <Spinner /> : "Send Reset Code"}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Link
            className="inline-flex items-center gap-2 text-sm font-medium text-[#0aad4e] hover:underline"
            href="/login"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to Sign In
          </Link>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-6 text-center text-sm text-slate-600 sm:mt-9">
          Remember your password?{" "}
          <Link
            className="font-semibold text-[#0aad4e] hover:underline"
            href="/login"
          >
            Sign In
          </Link>
        </div>
      </section>
    </main>
  );
}
