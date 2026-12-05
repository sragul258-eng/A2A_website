"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { Mail, Phone, MessageCircle, AlertCircle } from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/sections/footer";

const bookingSchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  mobileNumber: z
    .string()
    .min(10, "Please enter a valid mobile number.")
    .max(15, "Mobile number is too long."),
  laptopBrand: z.string().min(1, "Please select a laptop brand."),
  laptopModel: z.string().optional(),
  serviceRequired: z.string().min(1, "Please select a service."),
  problemDescription: z
    .string()
    .min(10, "Please describe the issue in more detail."),
  preferredDate: z.string().optional(),
  preferredTime: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

const laptopBrands = [
  "Apple MacBook",
  "Dell",
  "HP",
  "Lenovo",
  "Acer",
  "Asus",
  "MSI",
  "Samsung",
  "Other",
];

const services = [
  { value: "chip-level", label: "Chip-Level Service" },
  { value: "hardware-upgrades", label: "Hardware Upgrades (RAM/SSD)" },
  { value: "laptop-maintenance", label: "Laptop Maintenance" },
  { value: "software-solutions", label: "Software Solutions" },
  { value: "screen-keyboard", label: "Screen and Keyboard Repair" },
  { value: "power-charging", label: "Power and Charging Issues" },
];

const timeSlots = [
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
];

export default function BookPage() {
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      fullName: "",
      mobileNumber: "",
      laptopBrand: "",
      laptopModel: "",
      serviceRequired: "",
      problemDescription: "",
      preferredDate: "",
      preferredTime: "",
    },
  });

  const onSubmit = async (data: BookingFormValues) => {
    setSubmitting(true);
    // Simulate submission to backend (mock for frontend development)
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSubmitted(true);
    setSubmitting(false);
  };

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP || "";

  if (submitted) {
    return (
      <div className="flex flex-col flex-1">
        <Navbar />
        <main className="flex-1">
          <section className="section section-inner">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-soft rounded-2xl p-10 md:p-16 border border-border max-w-2xl mx-auto text-center"
            >
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-600 mx-auto mb-4">
                <AlertCircle className="w-6 h-6" />{" "}
              </div>
              <h2 className="font-heading font-bold text-navy-deep text-2xl mb-4">
                Enquiry Received
              </h2>
              <p className="text-text-secondary leading-relaxed mb-8">
                Thank you for contacting A2A Laptop Shopp. Your service enquiry
                has been received. Our team will contact you shortly to discuss
                the next steps.
              </p>
              <p className="text-sm text-text-secondary">
                Please note: an enquiry submission is not a confirmed
                appointment. Appointment confirmation happens after our team
                reviews and accepts your request.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="solid" asChild>
                  <Link href="/">Back to Home</Link>
                </Button>
                {whatsappNumber && (
                  <Button
                    variant="outline"
                    asChild
                    className="border-navy-deep/30 text-navy-deep hover:bg-navy-deep hover:text-white"
                  >
                    <Link
                      href={`https://wa.me/${whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Message on WhatsApp
                    </Link>
                  </Button>
                )}
              </div>
            </motion.div>
          </section>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        {/* Page hero */}
        <section className="relative h-[50vh] min-h-[320px] flex items-center justify-center overflow-hidden bg-navy-deep">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#183B67/40,transparent)]" />
          <div className="relative z-10 section-inner px-6 text-center">
            <span className="eyebrow mx-auto mb-2 block">
              Book Your Service
            </span>
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
              Let's Take Care of Your Laptop.
            </h1>
            <p className="text-slate-300 max-w-md mx-auto">
              Tell us about your laptop and the issue you're facing. We'll get
              back to you shortly.
            </p>
          </div>
        </section>

        <section className="section section-inner">
          <div className="grid lg:grid-cols-12 gap-12">
            {/* Form column */}
            <div className="lg:col-span-7 space-y-8">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <TextField
                    label="Full Name"
                    id="fullName"
                    {...register("fullName")}
                    error={errors.fullName?.message}
                  />
                  <TextField
                    label="Mobile Number"
                    id="mobileNumber"
                    type="tel"
                    {...register("mobileNumber")}
                    error={errors.mobileNumber?.message}
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <SelectField
                    label="Laptop Brand"
                    id="laptopBrand"
                    {...register("laptopBrand")}
                    error={errors.laptopBrand?.message}
                  >
                    <option value="">Select a brand</option>
                    {laptopBrands.map((brand) => (
                      <option key={brand} value={brand}>
                        {brand}
                      </option>
                    ))}
                  </SelectField>
                  <TextField
                    label="Laptop Model (Optional)"
                    id="laptopModel"
                    placeholder="e.g. MacBook Pro 14 M2"
                    {...register("laptopModel")}
                  />
                </div>

                <SelectField
                  label="Service Required"
                  id="serviceRequired"
                  {...register("serviceRequired")}
                  error={errors.serviceRequired?.message}
                >
                  <option value="">Select a service</option>
                  {services.map((s) => (
                    <option key={s.value} value={s.value}>
                      {s.label}
                    </option>
                  ))}
                </SelectField>

                <TextAreaField
                  label="Problem Description"
                  id="problemDescription"
                  placeholder="What issue are you experiencing with your laptop?"
                  {...register("problemDescription")}
                  error={errors.problemDescription?.message}
                />

                <div className="grid md:grid-cols-2 gap-6">
                  <DateField
                    label="Preferred Visit Date (Optional)"
                    id="preferredDate"
                    type="date"
                    {...register("preferredDate")}
                  />
                  <SelectField
                    label="Preferred Visit Time (Optional)"
                    id="preferredTime"
                    {...register("preferredTime")}
                  >
                    <option value="">Select a time</option>
                    {timeSlots.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </SelectField>
                </div>

                <Button
                  variant="solid"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full shadow-lg shadow-blue-accent/20"
                >
                  {isSubmitting ? "Sending enquiry..." : "Send Enquiry"}
                </Button>

                <p className="text-xs text-text-secondary text-center">
                  We do not ask for laptop passwords. Your enquiry is handled
                  with care and confidentiality.
                </p>
              </form>
            </div>

            {/* WhatsApp contact panel */}
            <div className="lg:col-span-5">
              <GlassCard variant="strong" className="h-fit sticky top-24">
                <div className="space-y-6">
                  <div>
                    <h3 className="font-heading font-bold text-navy-deep text-lg mb-2">
                      Need Immediate Help?
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed">
                      Message us on WhatsApp for a quick response about our
                      services, pricing, or booking availability.
                    </p>
                  </div>
                  {whatsappNumber ? (
                    <Button
                      variant="solid"
                      size="lg"
                      className="w-full flex items-center justify-center gap-2 shadow-lg shadow-blue-accent/20"
                      asChild
                    >
                      <Link
                        href={`https://wa.me/${whatsappNumber}?text=Hi%20A2A%20Laptop%20Shopp,%20I%20would%20like%20to%20book%20a%20service.`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <MessageCircle className="w-5 h-5" />
                        Chat on WhatsApp
                      </Link>
                    </Button>
                  ) : (
                    <Button variant="glass" size="lg" className="w-full" disabled>
                      WhatsApp not configured
                    </Button>
                  )}
                </div>

                <div className="pt-6 border-t border-border/40 space-y-4">
                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-blue-accent shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-navy-deep">
                        Email
                      </p>
                      <a
                        href="mailto:a2alaptopshopp@gmail.com"
                        className="text-text-secondary text-sm hover:text-blue-accent transition-colors"
                      >
                        a2alaptopshopp@gmail.com
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-blue-accent shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-navy-deep">
                        Phone
                      </p>
                      <p className="text-text-secondary text-sm">
                        {process.env.NEXT_PUBLIC_SHOP_PHONE || "Coming soon"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-border/40">
                  <p className="text-xs text-text-secondary leading-relaxed">
                    Enquiry submissions are not confirmed appointments. Our team
                    will contact you to confirm availability before any repair
                    work begins.
                  </p>
                </div>
              </GlassCard>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

interface TextFieldProps {
  label: string;
  id: string;
  error?: string | undefined;
  type?: string;
  placeholder?: string;
}

function TextField({
  label,
  id,
  error,
  type = "text",
  placeholder,
  ...props
}: TextFieldProps & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium text-navy-deep block">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        className={`glass-soft rounded-lg px-4 py-3 border w-full text-sm text-navy-deep focus:border-blue-accent focus:outline-none transition-border ${
          error ? "border-red-500" : ""
        }`}
        {...props}
      />
      {error && (
        <p className="text-xs text-red-600">{error}</p>
      )}
    </div>
  );
}

interface SelectFieldProps {
  label: string;
  id: string;
  error?: string | undefined;
  children: React.ReactNode;
}

function SelectField({
  label,
  id,
  error,
  children,
}: SelectFieldProps) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium text-navy-deep block">
        {label}
      </label>
      <select
        id={id}
        className={`glass-soft rounded-lg px-4 py-3 border w-full text-sm text-navy-deep focus:border-blue-accent focus:outline-none transition-border appearance-none ${
          error ? "border-red-500" : ""
        }`}
      >
        {children}
      </select>
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

interface TextAreaFieldProps {
  label: string;
  id: string;
  error?: string | undefined;
  placeholder?: string;
}

function TextAreaField({
  label,
  id,
  error,
  placeholder,
  ...props
}: TextAreaFieldProps & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium text-navy-deep block">
        {label}
      </label>
      <textarea
        id={id}
        placeholder={placeholder}
        rows={4}
        className={`glass-soft rounded-lg px-4 py-3 border w-full text-sm text-navy-deep focus:border-blue-accent focus:outline-none transition-border ${
          error ? "border-red-500" : ""
        }`}
        {...props}
      />
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
}

interface DateFieldProps {
  label: string;
  id: string;
}

function DateField({ label, id, ...props }: DateFieldProps & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="text-sm font-medium text-navy-deep block">
        {label}
      </label>
      <input
        id={id}
        type="date"
        className={`glass-soft rounded-lg px-4 py-3 border w-full text-sm text-navy-deep focus:border-blue-accent focus:outline-none transition-border`}
        {...props}
      />
    </div>
  );
}
