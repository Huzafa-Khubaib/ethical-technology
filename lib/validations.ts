import { z } from "zod";
import { budgetRanges, serviceOptions } from "@/data/services";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name")
    .max(100, "Name is too long"),
  email: z.string().trim().email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number")
    .max(30, "Phone number is too long"),
  service: z
    .string()
    .refine(
      (value): value is (typeof serviceOptions)[number] =>
        (serviceOptions as readonly string[]).includes(value),
      { message: "Select a service" }
    ),
  budget: z
    .string()
    .refine(
      (value): value is (typeof budgetRanges)[number] =>
        (budgetRanges as readonly string[]).includes(value),
      { message: "Select a budget range" }
    ),
  message: z
    .string()
    .trim()
    .min(1, "Please enter a short message")
    .max(2000, "Message is too long"),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
