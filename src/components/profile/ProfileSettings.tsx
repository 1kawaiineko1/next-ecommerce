"use client";

import {
  saveLoggedUserData,
  saveLoggedUserPassword,
} from "@/actions/profile.actions";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  newPasswordSchema,
  updateSchema,
  type NewPasswordSchemaType,
  type UpdateSchemaType,
} from "@/lib/schemas/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Save,
  UserRound,
} from "lucide-react";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";

const profileFields = [
  {
    name: "name",
    label: "Full Name",
    type: "text",
    autoComplete: "name",
    placeholder: undefined,
  },
  {
    name: "email",
    label: "Email Address",
    type: "email",
    autoComplete: "email",
    placeholder: "Enter your email",
  },
  {
    name: "phone",
    label: "Phone Number",
    type: "tel",
    autoComplete: "tel",
    placeholder: "01xxxxxxxxx",
  },
] as const;

const passwordFields = [
  {
    name: "currentPassword",
    label: "Current Password",
    placeholder: "Enter your current password",
    autoComplete: "current-password",
  },
  {
    name: "password",
    label: "New Password",
    placeholder: "Enter your new password",
    autoComplete: "new-password",
  },
  {
    name: "rePassword",
    label: "Confirm New Password",
    placeholder: "Confirm your new password",
    autoComplete: "new-password",
  },
] as const;

const inputClasses =
  "h-10 rounded-lg border-[#E5E7EB] bg-white px-3 text-sm shadow-none placeholder:text-[#9CA3AF] focus-visible:border-[#16A34A] focus-visible:ring-[#16A34A]/20";

function isSuccessResponse(response: {
  message?: string;
  statusMsg?: string;
}) {
  return response.message === "success" || response.statusMsg === "success";
}

function responseMessage(response: { message?: string } | null, fallback: string) {
  return response?.message && response.message !== "success"
    ? response.message
    : fallback;
}

export default function ProfileSettings() {
  const session = useSession();
  const [visiblePasswords, setVisiblePasswords] = useState({
    currentPassword: false,
    password: false,
    rePassword: false,
  });

  const {
    control: profileControl,
    handleSubmit: handleProfileSubmit,
    reset: resetProfileForm,
    formState: { isSubmitting: isSavingProfile },
  } = useForm<UpdateSchemaType>({
    mode: "onBlur",
    resolver: zodResolver(updateSchema),
    defaultValues: { name: "", email: "", phone: "" },
  });

  const {
    control: passwordControl,
    handleSubmit: handlePasswordSubmit,
    reset: resetPasswordForm,
    formState: { isSubmitting: isSavingPassword },
  } = useForm<NewPasswordSchemaType>({
    mode: "onBlur",
    resolver: zodResolver(newPasswordSchema),
    defaultValues: { currentPassword: "", password: "", rePassword: "" },
  });

  const profileName = session.data?.user?.name ?? "";
  const profileEmail = session.data?.user?.email ?? "";
  const userRole = session.data?.user?.role ?? "User";

  useEffect(() => {
    if (session.status === "authenticated") {
      resetProfileForm({
        name: profileName,
        email: profileEmail,
        phone: "",
      });
    }
  }, [
    resetProfileForm,
    profileEmail,
    profileName,
    session.status,
  ]);

  async function handleSaveProfile(values: UpdateSchemaType) {
    try {
      const response = await saveLoggedUserData(values);
      if (isSuccessResponse(response)) {
        resetProfileForm(values);
        toast.success(
          responseMessage(response, "Your profile information was updated."),
        );
        return;
      }

      toast.error(responseMessage(response, "Unable to update your profile."));
    } catch (error) {
      console.error("Profile update failed:", error);
      toast.error("Unable to update your profile. Please try again.");
    }
  }

  async function handleSavePassword(values: NewPasswordSchemaType) {
    try {
      const response = await saveLoggedUserPassword(values);
      if (isSuccessResponse(response)) {
        resetPasswordForm();
        toast.success(
          responseMessage(response, "Your password was changed successfully."),
        );
        return;
      }

      toast.error(responseMessage(response, "Unable to change your password."));
    } catch (error) {
      console.error("Password update failed:", error);
      toast.error("Unable to change your password. Please try again.");
    }
  }

  return (
    <main className="min-w-0 flex-1">
      <header className="mb-4">
        <h1 className="text-xl font-bold text-[#111827]">Account Settings</h1>
        <p className="mt-1 text-sm text-[#6B7280]">
          Update your profile information and change your password
        </p>
      </header>

      <section
        aria-labelledby="profile-information-heading"
        className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-sm"
      >
        <form
          className="px-5 py-5 sm:px-6 sm:py-6"
          onSubmit={handleProfileSubmit(handleSaveProfile)}
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#16A34A]">
              <UserRound aria-hidden="true" className="size-5" />
            </span>
            <div>
              <h2
                className="text-base font-semibold text-[#111827]"
                id="profile-information-heading"
              >
                Profile Information
              </h2>
              <p className="text-sm text-[#6B7280]">
                Update your personal details
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {profileFields.map(
              ({ name, label, type, autoComplete, placeholder }) => (
                <Controller
                  control={profileControl}
                  key={name}
                  name={name}
                  render={({ field, fieldState }) => (
                    <Field
                      className="gap-1.5"
                      data-invalid={fieldState.invalid}
                    >
                      <FieldLabel
                        className="text-xs font-medium text-[#374151]"
                        htmlFor={`profile-${field.name}`}
                      >
                        {label}
                      </FieldLabel>
                      <Input
                        {...field}
                        aria-invalid={fieldState.invalid}
                        autoComplete={autoComplete}
                        className={inputClasses}
                        id={`profile-${field.name}`}
                        placeholder={placeholder}
                        type={type}
                      />
                      {fieldState.invalid && (
                        <FieldError errors={[fieldState.error]} />
                      )}
                    </Field>
                  )}
                />
              ),
            )}
          </div>

          <Button
            className="mt-5 h-10 rounded-lg bg-[#16A34A] px-5 text-sm font-semibold text-white shadow-[0_4px_8px_rgba(22,163,74,0.2)] hover:bg-[#15803D]"
            disabled={isSavingProfile}
            type="submit"
          >
            <Save aria-hidden="true" className="size-4" />
            {isSavingProfile ? "Saving..." : "Save Changes"}
          </Button>
        </form>

        <div className="border-t border-[#F3F4F6] bg-[#F9FAFB] px-5 py-5 sm:px-6">
          <h3 className="text-sm font-semibold text-[#111827]">
            Account Information
          </h3>
          <dl className="mt-3 space-y-3 text-xs">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[#6B7280]">User ID</dt>
              <dd className="text-[#9CA3AF]">-</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-[#6B7280]">Role</dt>
              <dd className="rounded-full bg-[#DCFCE7] px-2.5 py-1 font-medium text-[#15803D]">
                {userRole}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section
        aria-labelledby="change-password-heading"
        className="mt-4 rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-sm sm:p-6"
      >
        <div className="mb-5 flex items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#FEF3C7] text-[#D97706]">
            <LockKeyhole aria-hidden="true" className="size-5" />
          </span>
          <div>
            <h2
              className="text-base font-semibold text-[#111827]"
              id="change-password-heading"
            >
              Change Password
            </h2>
            <p className="text-sm text-[#6B7280]">
              Update your account password
            </p>
          </div>
        </div>

        <form
          className="space-y-3"
          onSubmit={handlePasswordSubmit(handleSavePassword)}
        >
          {passwordFields.map(({ name, label, placeholder, autoComplete }) => (
            <Controller
              control={passwordControl}
              key={name}
              name={name}
              render={({ field, fieldState }) => (
                <Field className="gap-1.5" data-invalid={fieldState.invalid}>
                  <FieldLabel
                    className="text-xs font-medium text-[#374151]"
                    htmlFor={`password-${field.name}`}
                  >
                    {label}
                  </FieldLabel>
                  <div className="relative">
                    <Input
                      {...field}
                      aria-invalid={fieldState.invalid}
                      autoComplete={autoComplete}
                      className={`${inputClasses} pr-10`}
                      id={`password-${field.name}`}
                      placeholder={placeholder}
                      type={visiblePasswords[name] ? "text" : "password"}
                    />
                    <button
                      aria-label={
                        visiblePasswords[name]
                          ? `Hide ${label.toLowerCase()}`
                          : `Show ${label.toLowerCase()}`
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] transition-colors hover:text-[#4B5563]"
                      onClick={() =>
                        setVisiblePasswords((current) => ({
                          ...current,
                          [name]: !current[name],
                        }))
                      }
                      type="button"
                    >
                      {visiblePasswords[name] ? (
                        <EyeOff aria-hidden="true" className="size-4" />
                      ) : (
                        <Eye aria-hidden="true" className="size-4" />
                      )}
                    </button>
                  </div>
                  {name === "password" && (
                    <p className="text-[11px] text-[#6B7280]">
                      Use at least 8 characters with uppercase, lowercase, a
                      number, and a symbol.
                    </p>
                  )}
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          ))}

          <Button
            className="mt-2 h-10 rounded-lg bg-[#EA7600] px-5 text-sm font-semibold text-white shadow-[0_4px_8px_rgba(234,118,0,0.2)] hover:bg-[#D96A00]"
            disabled={isSavingPassword}
            type="submit"
          >
            <LockKeyhole aria-hidden="true" className="size-4" />
            {isSavingPassword ? "Changing..." : "Change Password"}
          </Button>
        </form>
      </section>
    </main>
  );
}
