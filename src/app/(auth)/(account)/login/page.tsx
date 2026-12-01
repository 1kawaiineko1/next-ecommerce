"use client";

import StaticAuth from "@/components/common/staticAuth";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { loginSchema, LoginSchemaType } from "@/lib/schemas/auth.schema";
import { faFacebook, faGoogle } from "@fortawesome/free-brands-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, LockKeyhole, Mail, Star, UsersRound } from "lucide-react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

export default function Login() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const {
    handleSubmit,
    control,
    formState: { isSubmitting },
  } = useForm<LoginSchemaType>({
    mode: "all",
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });

  async function handleLogin(values: LoginSchemaType) {
    const response = await signIn("credentials", {
      redirect: false,
      email: values.email,
      password: values.password,
    });

    if (response?.ok) {
      toast.success("login successfully");
      router.push("/products");
    } else {
      toast.error(response?.error ?? "Unable to sign in. Please try again.");
    }
  }

  return (
    <div className="container py-16 mx-auto px-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
        <div className="hidden lg:block">
          <StaticAuth />
        </div>
        <div className="w-full">
          <main className="bg-white rounded-2xl shadow-xl p-8 lg:p-12">
            <header className="text-center mb-8">
              <Link
                aria-label="FreshCart home"
                className="flex items-center justify-center mb-4"
                href="/"
              >
                <span className="text-3xl font-bold text-[#16a34a]">Fresh</span>
                <span className="text-3xl font-bold text-gray-800">Cart</span>
              </Link>
              <h1
                className="text-2xl font-bold text-gray-800 mb-2"
                id="login-heading"
              >
                Welcome Back!
              </h1>
              <p className="text-gray-600">
                Sign in to continue your fresh shopping experience
              </p>
            </header>

            <div className="space-y-3 mb-6">
              <button
                className="w-full flex items-center justify-center gap-3 py-3 px-4 border-2 border-gray-200 rounded-xl hover:border-[#86efac] hover:bg-[#f0fdf4] transition-all duration-200"
                onClick={() =>
                  toast.info("Google sign-in is not configured yet.")
                }
                type="button"
              >
                <FontAwesomeIcon
                  icon={faGoogle}
                  className="text-red-500 text-lg"
                />
                <span className="font-medium text-gray-700">
                  Continue with Google
                </span>
              </button>
              <button
                className="w-full flex items-center justify-center gap-3 py-3 px-4 border-2 border-gray-200 rounded-xl hover:border-[#86efac] hover:bg-[#f0fdf4] transition-all duration-200"
                onClick={() =>
                  toast.info("Facebook sign-in is not configured yet.")
                }
                type="button"
              >
                <FontAwesomeIcon
                  icon={faFacebook}
                  className="text-blue-600 text-lg"
                />
                <span className="font-medium text-gray-700">
                  Continue with Facebook
                </span>
              </button>
            </div>

            <div className="my-6 flex items-center gap-3 font-medium text-slate-500">
              <span aria-hidden="true" className="h-px flex-1 bg-slate-200" />
              <span className="text-gray-500 text-sm font-medium">
                OR CONTINUE WITH EMAIL
              </span>
              <span aria-hidden="true" className="h-px flex-1 bg-slate-200" />
            </div>

            <form className="space-y-6" onSubmit={handleSubmit(handleLogin)}>
              <Controller
                control={control}
                name="email"
                render={({ field, fieldState }) => (
                  <Field className="gap-2" data-invalid={fieldState.invalid}>
                    <FieldLabel
                      className="block text-sm font-semibold text-gray-700 mb-2"
                      htmlFor={field.name}
                    >
                      Email Address
                    </FieldLabel>
                    <div className="relative">
                      <Mail
                        aria-hidden="true"
                        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400"
                      />
                      <Input
                        {...field}
                        aria-invalid={fieldState.invalid}
                        autoComplete="email"
                        className="w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#22c55e] focus:ring-2 focus:ring-[#dcfce7] transition-all bg-transparent"
                        id={field.name}
                        placeholder="Enter your email"
                        type="email"
                      />
                    </div>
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
                  <Field className="gap-2" data-invalid={fieldState.invalid}>
                    <div className="flex items-center justify-between gap-3">
                      <FieldLabel
                        className="block text-sm font-semibold text-gray-700 mb-2"
                        htmlFor={field.name}
                      >
                        Password
                      </FieldLabel>
                      <Link
                        className="text-sm font-medium text-[#0aad4e] hover:underline"
                        href="/confirm-email"
                      >
                        Forgot Password?
                      </Link>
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
                        className="w-full px-4 py-3 pl-12 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#22c55e] focus:ring-2 focus:ring-[#dcfce7] transition-all bg-transparent"
                        id={field.name}
                        placeholder="Enter your password"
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

              <label className="flex w-fit cursor-pointer items-center gap-2 text-xs text-[#21313c]">
                <input
                  className="size-3.5 accent-[#0aad4e]"
                  name="keepSignedIn"
                  type="checkbox"
                />
                Keep me signed in
              </label>

              <Button
                className="w-full h-auto bg-[#16a34a] text-white py-3 px-4 rounded-xl hover:bg-[#15803d] transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isSubmitting}
                type="submit"
              >
                {isSubmitting ? <Spinner /> : "Sign In"}
              </Button>
            </form>

            <div className="text-center mt-8 pt-6 border-t border-gray-100 text-gray-600 font-medium">
              New to FreshCart?{" "}
              <Link
                className="font-semibold text-[#0aad4e] hover:underline cursor-pointer"
                href="/register"
              >
                Create an account
              </Link>
            </div>

            <ul className="flex items-center justify-center space-x-6 mt-6 text-xs text-gray-500">
              <li className="flex items-center">
                <LockKeyhole aria-hidden="true" className="size-3 mr-1" />
                SSL Secured
              </li>
              <li className="flex items-center">
                <UsersRound aria-hidden="true" className="size-3 mr-1" />
                50K+ Users
              </li>
              <li className="flex items-center">
                <Star aria-hidden="true" className="size-3 fill-current mr-1" />
                4.9 Rating
              </li>
            </ul>
          </main>
        </div>
      </div>
    </div>
  );
}
