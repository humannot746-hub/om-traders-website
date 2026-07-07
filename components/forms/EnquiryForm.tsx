"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CircleCheckBig, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { submitEnquiry } from "@/lib/actions/submit-enquiry";

const enquirySchema = z.object({
  customerName: z.string().trim().min(2, "Please enter your full name").max(150),
  mobile: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  email: z.string().trim().email("Enter a valid email address").optional().or(z.literal("")),
  city: z.string().trim().max(100).optional().or(z.literal("")),
  projectType: z.string().trim().max(150).optional().or(z.literal("")),
  message: z.string().trim().max(1000).optional().or(z.literal("")),
});

type EnquiryFormValues = z.infer<typeof enquirySchema>;

type EnquiryFormProps = {
  productId?: string;
  productName?: string;
  submitLabel?: string;
  showProductSelect?: boolean;
  categories?: { slug: string; name: string }[];
};

export function EnquiryForm({
  productId,
  productName,
  submitLabel = "Submit Enquiry",
  showProductSelect = false,
  categories = [],
}: EnquiryFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      message: productName ? `I'm interested in ${productName}.` : "",
    },
  });

  async function onSubmit(values: EnquiryFormValues) {
    setServerError(null);
    const result = await submitEnquiry({
      customerName: values.customerName,
      mobile: values.mobile,
      email: values.email,
      city: values.city,
      projectType: values.projectType,
      message: values.message,
      productId,
    });

    if (!result.success) {
      setServerError(result.message);
      return;
    }

    setSubmitted(true);
    reset();
  }

  if (submitted) {
    return (
      <div className="rounded-card border border-success/30 bg-success/5 p-8 text-center">
        <CircleCheckBig className="mx-auto text-success" size={40} />
        <h3 className="mt-4 text-card-heading font-heading font-bold text-text-primary">
          Thank you!
        </h3>
        <p className="mt-2 text-sm text-text-secondary">
          We&apos;ve received your enquiry and our team will contact you shortly.
        </p>
        <Button variant="secondary" className="mt-6" onClick={() => setSubmitted(false)}>
          Submit Another Enquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {serverError && (
        <div className="rounded-input border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">
          {serverError}
        </div>
      )}

      <div>
        <label htmlFor="customerName" className="mb-1.5 block text-sm font-medium text-text-primary">
          Full Name
        </label>
        <input
          id="customerName"
          type="text"
          {...register("customerName")}
          className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none transition-colors focus:border-secondary"
          placeholder="Your full name"
        />
        {errors.customerName && (
          <p className="mt-1.5 text-xs text-danger">{errors.customerName.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="mobile" className="mb-1.5 block text-sm font-medium text-text-primary">
            Mobile Number
          </label>
          <input
            id="mobile"
            type="tel"
            inputMode="numeric"
            {...register("mobile")}
            className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none transition-colors focus:border-secondary"
            placeholder="98765 43210"
          />
          {errors.mobile && <p className="mt-1.5 text-xs text-danger">{errors.mobile.message}</p>}
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-text-primary">
            Email (Optional)
          </label>
          <input
            id="email"
            type="email"
            {...register("email")}
            className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none transition-colors focus:border-secondary"
            placeholder="you@example.com"
          />
          {errors.email && <p className="mt-1.5 text-xs text-danger">{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="city" className="mb-1.5 block text-sm font-medium text-text-primary">
            City (Optional)
          </label>
          <input
            id="city"
            type="text"
            {...register("city")}
            className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none transition-colors focus:border-secondary"
            placeholder="Anand, Nadiad, Vadodara..."
          />
        </div>

        {showProductSelect && (
          <div>
            <label
              htmlFor="projectType"
              className="mb-1.5 block text-sm font-medium text-text-primary"
            >
              Product Category
            </label>
            <select
              id="projectType"
              {...register("projectType")}
              className="w-full rounded-input border border-border px-4 py-3 text-sm text-text-primary outline-none transition-colors focus:border-secondary"
              defaultValue=""
            >
              <option value="" disabled>
                Select a category
              </option>
              {categories.map((category) => (
                <option key={category.slug} value={category.name}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-text-primary">
          Your Requirement
        </label>
        <textarea
          id="message"
          rows={4}
          {...register("message")}
          className="w-full resize-none rounded-input border border-border px-4 py-3 text-sm outline-none transition-colors focus:border-secondary"
          placeholder="Tell us what you're looking for..."
        />
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting && <LoaderCircle size={18} className="animate-spin" />}
        {isSubmitting ? "Submitting..." : submitLabel}
      </Button>
    </form>
  );
}
