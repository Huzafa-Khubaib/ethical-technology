"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { contactSchema } from "@/lib/validations";
import { budgetRanges, serviceOptions } from "@/data/services";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type FormValues = {
  name: string;
  email: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
};

const fieldClass =
  "w-full border-0 border-b border-[#E5E5E5] bg-transparent px-0 py-3 text-sm text-ink-800 outline-none transition focus:border-purple-600 dark:border-white/20 dark:text-white";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      service: "",
      budget: "",
      message: "",
    },
  });

  const onSubmit = async (values: FormValues) => {
    setStatus("idle");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        throw new Error(payload.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      reset();
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Unable to send your message right now."
      );
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Your name" error={errors.name?.message}>
          <input
            {...register("name")}
            className={fieldClass}
            autoComplete="name"
            placeholder="Your name"
          />
        </Field>
        <Field label="Your email" error={errors.email?.message}>
          <input
            {...register("email")}
            type="email"
            className={fieldClass}
            autoComplete="email"
            placeholder="Your email"
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Company / Service" error={errors.service?.message}>
          <select {...register("service")} className={fieldClass} defaultValue="">
            <option value="" disabled>
              Company / Service
            </option>
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Phone Number" error={errors.phone?.message}>
          <input
            {...register("phone")}
            type="tel"
            className={fieldClass}
            autoComplete="tel"
            placeholder="Phone Number"
          />
        </Field>
      </div>

      <Field label="Budget range" error={errors.budget?.message}>
        <select {...register("budget")} className={fieldClass} defaultValue="">
          <option value="" disabled>
            Budget range
          </option>
          {budgetRanges.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Your message (optional)" error={errors.message?.message}>
        <textarea
          {...register("message")}
          rows={4}
          className={cn(fieldClass, "resize-y")}
          placeholder="Your message (optional)"
        />
      </Field>

      {status === "success" ? (
        <p
          role="status"
          className="flex items-start gap-2 text-sm text-accent-green"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          Message sent. We’ll reply soon.
        </p>
      ) : null}

      {status === "error" ? (
        <p role="alert" className="flex items-start gap-2 text-sm text-red-500">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
          {errorMessage}
        </p>
      ) : null}

      <Button type="submit" variant="gradient" size="lg" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            Sending…
          </>
        ) : (
          "Submit"
        )}
      </Button>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1 text-sm font-medium">
      <span className="sr-only">{label}</span>
      {children}
      {error ? (
        <span className="block text-xs font-normal text-red-500">{error}</span>
      ) : null}
    </label>
  );
}
