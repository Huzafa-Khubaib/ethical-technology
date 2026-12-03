"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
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
  "peer w-full border-0 border-b border-[var(--card-border)] bg-transparent px-0 pb-3 pt-6 text-sm text-foreground outline-none transition-colors focus:border-[#22D3EE]";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    watch,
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
        <Field label="Your name" error={errors.name?.message} filled={Boolean(watch("name"))}>
          <input
            {...register("name")}
            className={fieldClass}
            autoComplete="name"
            placeholder=" "
          />
        </Field>
        <Field label="Your email" error={errors.email?.message} filled={Boolean(watch("email"))}>
          <input
            {...register("email")}
            type="email"
            className={fieldClass}
            autoComplete="email"
            placeholder=" "
          />
        </Field>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Company / Service" error={errors.service?.message} filled={Boolean(watch("service"))}>
          <select
            {...register("service")}
            className={cn(fieldClass, !watch("service") && "text-transparent")}
            defaultValue=""
          >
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
        <Field label="Phone Number" error={errors.phone?.message} filled={Boolean(watch("phone"))}>
          <input
            {...register("phone")}
            type="tel"
            className={fieldClass}
            autoComplete="tel"
            placeholder=" "
          />
        </Field>
      </div>

      <Field label="Budget range" error={errors.budget?.message} filled={Boolean(watch("budget"))}>
        <select
          {...register("budget")}
          className={cn(fieldClass, !watch("budget") && "text-transparent")}
          defaultValue=""
        >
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

      <Field
        label="Your message (optional)"
        error={errors.message?.message}
        filled={Boolean(watch("message"))}
      >
        <textarea
          {...register("message")}
          rows={4}
          className={cn(fieldClass, "resize-y")}
          placeholder=" "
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
        <AnimatePresence mode="wait" initial={false}>
          {isSubmitting ? (
            <motion.span
              key="loading"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="inline-flex items-center gap-2"
            >
              <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" aria-hidden />
              Sending…
            </motion.span>
          ) : status === "success" ? (
            <motion.span
              key="success"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="inline-flex items-center gap-2"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden />
              Sent
            </motion.span>
          ) : (
            <motion.span
              key="idle"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
            >
              Submit
            </motion.span>
          )}
        </AnimatePresence>
      </Button>
    </form>
  );
}

function Field({
  label,
  error,
  filled,
  children,
}: {
  label: string;
  error?: string;
  filled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="group relative block text-sm font-medium">
      {children}
      <span
        className={cn(
          "pointer-events-none absolute left-0 top-6 origin-left text-sm font-normal text-[var(--muted)] transition-transform duration-200 group-focus-within:-translate-y-5 group-focus-within:scale-90",
          filled && "-translate-y-5 scale-90 text-[#BB9AFF]"
        )}
      >
        {label}
      </span>
      {error ? (
        <span className="mt-1 block text-xs font-normal text-red-400">{error}</span>
      ) : null}
    </label>
  );
}
