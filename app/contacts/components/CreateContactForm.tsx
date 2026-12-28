"use client";

import { SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CreateContact } from "@/types/contacts";
import { createContactSchema } from "@/schema/schema";
import { createContactAction } from "@/server/contacts/actions";

export default function CreateContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<CreateContact>({
    resolver: zodResolver(createContactSchema),
    defaultValues: { firstName: "", lastName: "", email: "", phone: "" },
  });

  const onSubmit: SubmitHandler<CreateContact> = async (
    formFields: CreateContact,
  ) => {
    try {
      const result = await createContactAction(formFields);

      if (!result.ok) {
        setError("root.server", {
          type: "server",
          message: result.message ?? "No se pudo crear el contacto",
        });
        return;
      }

      reset();
    } catch {
      setError("root.server", {
        type: "server",
        message: "Unexpected error",
      });
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div>
          <label htmlFor="firstName">First Name</label>
          <input id="firstName" {...register("firstName")} />
          {errors.firstName && <span>{errors.firstName.message}</span>}
        </div>

        <div>
          <label htmlFor="lastName">Last Name</label>
          <input id="lastName" {...register("lastName")} />
          {errors.lastName && <span>{errors.lastName.message}</span>}
        </div>

        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />

          {errors.email && <span id="email-error">{errors.email.message}</span>}
        </div>

        <div>
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            type="tel"
            autoComplete="tel"
            {...register("phone")}
          />
          {errors.phone && <span>{errors.phone.message}</span>}
        </div>

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Loading..." : "Create Contact"}
        </button>
      </form>
      <div>
        {errors.root?.server && (
          <p role="alert">{errors.root.server.message}</p>
        )}
      </div>
    </div>
  );
}
