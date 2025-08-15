"use server"

import { z } from "zod" // Using zod for validation, assuming it's available or will be added. If not, I'll use basic validation.

// Define the schema for your form data
const contactFormSchema = z.object({
  firstname: z.string().min(1, "First name is required"),
  lastname: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  company: z.string().optional(),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(1, "Message is required"),
})

export async function submitContactForm(prevState: any, formData: FormData) {
  // Simulate a network delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const data = {
    firstname: formData.get("firstname"),
    lastname: formData.get("lastname"),
    email: formData.get("email"),
    company: formData.get("company"),
    subject: formData.get("subject"),
    message: formData.get("message"),
  }

  // Validate the form data
  const parsed = contactFormSchema.safeParse(data)

  if (!parsed.success) {
    return {
      success: false,
      message: "Validation failed. Please check your inputs.",
      errors: parsed.error.flatten().fieldErrors,
    }
  }

  // In a real application, you would send this data to an email service (e.g., SendGrid, Nodemailer)
  // or save it to a database.
  console.log("Contact form submitted:", parsed.data)

  return {
    success: true,
    message: "Your message has been sent successfully!",
  }
}
