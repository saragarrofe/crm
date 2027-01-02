"use client";

import { useRouter } from "next/navigation";
import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CreateContact } from "@/types/contacts";
import { createContactSchema } from "@/schema/schema";
import {
  createContactAction,
  restoreContactAction,
} from "@/server/contacts/actions";
import { Button } from "@/components/ui/button";
import { useState } from "react";

const fieldClass =
  "w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground transition-colors duration-[120ms] ease-out focus-visible:border-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/50 aria-invalid:border-destructive";

const labelClass = "text-sm font-medium text-foreground";
const errorClass = "text-sm text-destructive";

export default function CreateContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<CreateContact>({
    resolver: zodResolver(createContactSchema),
    defaultValues: { firstName: "", lastName: "", email: "", phone: "" },
  });
  const [isRestoring, setIsRestoring] = useState(false);
  const router = useRouter();
  const canRestore = errors.email?.type === "restorable";

  const handleRestore = async () => {
    setIsRestoring(true);

    try {
      const result = await restoreContactAction(getValues("email"));

      if (!result.ok) {
        setError("email", {
          type: "server",
          message: result.message,
        });
        return;
      }

      reset();
      router.push("/contacts");
    } catch {
      setError("root.server", {
        type: "server",
        message: "Unexpected error",
      });
    } finally {
      setIsRestoring(false);
    }
  };

  const onSubmit: SubmitHandler<CreateContact> = async (
    formFields: CreateContact,
  ) => {
    try {
      const result = await createContactAction(formFields);

      if (!result.ok) {
        if (result.field === "email") {
          setError("email", {
            type: result.canRestore ? "restorable" : "server",
            message: result.message,
          });
          return;
        }

        setError("root.server", {
          type: "server",
          message: result.message,
        });
        return;
      }

      reset();
      router.push("/contacts");
    } catch {
      setError("root.server", {
        type: "server",
        message: "Unexpected error",
      });
    }
  };

  const handleCancel = () => {
    reset();
    router.push("/contact");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-lg border border-border bg-card p-8"
    >
      <h2 className="font-heading text-xl font-semibold text-foreground">
        Contact details
      </h2>

      <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="firstName" className={labelClass}>
            First name *
          </label>
          <input
            id="firstName"
            placeholder="e.g. Ana"
            aria-invalid={!!errors.firstName}
            className={fieldClass}
            {...register("firstName")}
          />
          {errors.firstName && (
            <span className={errorClass}>{errors.firstName.message}</span>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="lastName" className={labelClass}>
            Last name *
          </label>
          <input
            id="lastName"
            placeholder="e.g. Beltrán"
            aria-invalid={!!errors.lastName}
            className={fieldClass}
            {...register("lastName")}
          />
          {errors.lastName && (
            <span className={errorClass}>{errors.lastName.message}</span>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className={labelClass}>
            Email *
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="ana@estudioartesanal.es"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={fieldClass}
            {...register("email")}
          />
          {errors.email && (
            <span id="email-error" className={errorClass}>
              {errors.email.message}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="phone" className={labelClass}>
            Phone
          </label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+34 612 345 678"
            className={fieldClass}
            {...register("phone")}
          />
          {errors.phone && (
            <span className={errorClass}>{errors.phone.message}</span>
          )}
        </div>
      </div>

      {errors.root?.server && (
        <p role="alert" className={`mt-5 ${errorClass}`}>
          {errors.root.server.message}
        </p>
      )}

      <div className="mt-8 flex items-center justify-end gap-3 border-t border-border pt-6">
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={handleCancel}
        >
          Cancel
        </Button>
        <Button
          type={canRestore ? "button" : "submit"}
          size="lg"
          disabled={isSubmitting || isRestoring}
          onClick={canRestore ? handleRestore : undefined}
        >
          {isRestoring
            ? "Restoring..."
            : isSubmitting
              ? "Saving..."
              : canRestore
                ? "Restore contact"
                : "Create contact"}
        </Button>
      </div>
    </form>
  );
}
