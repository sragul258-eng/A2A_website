"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MessageCircle,
  CheckCircle2,
  Clock,
  MapPin,
  ShieldCheck,
  ArrowRight,
  Info,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { Section, SectionHeader } from "@/components/ui/section";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/sections/footer";
import { SITE_CONFIG, getWhatsAppHref } from "@/lib/site-config";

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
    .min(10, "Please describe the issue in at least 10 characters."),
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
  { value: "hardware-upgrades", label: "Hardware Upgrades (RAM / SSD)" },
  { value: "laptop-maintenance", label: "Laptop Maintenance & Cleaning" },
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

const inputClass =
  "w-full rounded-[14px] border border-border bg-white/90 px-4 py-3 text-sm text-navy-deep placeholder:text-text-secondary/70 focus:border-blue-accent focus:ring-2 focus:ring-blue-accent/15 focus:outline-none transition-all";

function BookingFormSection() {
  const searchParams = useSearchParams();
  const [submitted, setSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<BookingFormValues | null>(
    null
  );

  const initialService = searchParams.get("service") || "";
  const initialIssue = searchParams.get("issue") || "";

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      fullName: "",
      mobileNumber: "",
      laptopBrand: "",
      laptopModel: "",
      serviceRequired: initialService,
      problemDescription: initialIssue
        ? `${initialIssue} — `
        : "",
      preferredDate: "",
      preferredTime: "",
    },
  });

  useEffect(() => {
    if (initialService) setValue("serviceRequired", initialService);
    if (initialIssue) setValue("problemDescription", `${initialIssue} — `);
  }, [initialService, initialIssue, setValue]);

  const onSubmit = async (data: BookingFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmittedData(data);
    setSubmitted(true);
  };

  const whatsappHref = getWhatsAppHref(
    "Hello A2A Laptop Shopp, I would like to book a laptop service."
  );

  if (submitted) {
    return (
      <Section className="bg-bg-soft">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-[28px] p-8 sm:p-12 max-w-2xl mx-auto text-center"
        >
          <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-accent mx-auto mb-6">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h2 className="font-heading font-bold text-navy-deep text-2xl sm:text-3xl mb-4">
            Service Enquiry Received
          </h2>
          <p className="text-text-secondary leading-relaxed mb-4">
            Thank you{submittedData?.fullName ? `, ${submittedData.fullName}` : ""}.
            Your service enquiry has been recorded. Our team will review your
            laptop details and contact you shortly.
          </p>
          <p className="text-xs sm:text-sm text-text-secondary bg-pale-blue/70 border border-border rounded-[16px] p-4 mb-8">
            Please note: submitting an enquiry is not a confirmed appointment.
            Confirmation happens after our team reviews your request.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="solid" size="lg" asChild>
              <Link href="/">Back to Home</Link>
            </Button>
            {whatsappHref && (
              <Button variant="outline" size="lg" asChild>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </Button>
            )}
          </div>
        </motion.div>
      </Section>
    );
  }

  return (
    <Section className="bg-bg-soft">
      <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Form Column */}
        <div className="lg:col-span-7">
          <GlassCard variant="strong" className="rounded-[28px] p-6 sm:p-10">
            <div className="mb-8">
              <h2 className="font-heading font-bold text-navy-deep text-2xl mb-2">
                Service Enquiry Form
              </h2>
              <p className="text-sm text-text-secondary">
                Fill in your laptop and issue details below. We will respond
                with next steps.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium text-navy-deep mb-1.5"
                  >
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    placeholder="Your full name"
                    className={inputClass}
                    {...register("fullName")}
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red-600 mt-1.5">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="mobileNumber"
                    className="block text-sm font-medium text-navy-deep mb-1.5"
                  >
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="mobileNumber"
                    type="tel"
                    placeholder="Enter your mobile number"
                    className={inputClass}
                    {...register("mobileNumber")}
                  />
                  {errors.mobileNumber && (
                    <p className="text-xs text-red-600 mt-1.5">
                      {errors.mobileNumber.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="laptopBrand"
                    className="block text-sm font-medium text-navy-deep mb-1.5"
                  >
                    Laptop Brand <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="laptopBrand"
                    className={inputClass}
                    {...register("laptopBrand")}
                  >
                    <option value="">Select brand</option>
                    {laptopBrands.map((brand) => (
                      <option key={brand} value={brand}>
                        {brand}
                      </option>
                    ))}
                  </select>
                  {errors.laptopBrand && (
                    <p className="text-xs text-red-600 mt-1.5">
                      {errors.laptopBrand.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="laptopModel"
                    className="block text-sm font-medium text-navy-deep mb-1.5"
                  >
                    Laptop Model{" "}
                    <span className="text-xs text-text-secondary">(Optional)</span>
                  </label>
                  <input
                    id="laptopModel"
                    type="text"
                    placeholder="e.g., Dell XPS 13, MacBook Pro"
                    className={inputClass}
                    {...register("laptopModel")}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="serviceRequired"
                  className="block text-sm font-medium text-navy-deep mb-1.5"
                >
                  Service Required <span className="text-red-500">*</span>
                </label>
                <select
                  id="serviceRequired"
                  className={inputClass}
                  {...register("serviceRequired")}
                >
                  <option value="">Select a service category</option>
                  {services.map((svc) => (
                    <option key={svc.value} value={svc.value}>
                      {svc.label}
                    </option>
                  ))}
                </select>
                {errors.serviceRequired && (
                  <p className="text-xs text-red-600 mt-1.5">
                    {errors.serviceRequired.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="problemDescription"
                  className="block text-sm font-medium text-navy-deep mb-1.5"
                >
                  Problem Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="problemDescription"
                  rows={4}
                  placeholder="Describe the issue you are experiencing..."
                  className={inputClass}
                  {...register("problemDescription")}
                />
                {errors.problemDescription && (
                  <p className="text-xs text-red-600 mt-1.5">
                    {errors.problemDescription.message}
                  </p>
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="preferredDate"
                    className="block text-sm font-medium text-navy-deep mb-1.5"
                  >
                    Preferred Date{" "}
                    <span className="text-xs text-text-secondary">(Optional)</span>
                  </label>
                  <input
                    id="preferredDate"
                    type="date"
                    className={inputClass}
                    {...register("preferredDate")}
                  />
                </div>

                <div>
                  <label
                    htmlFor="preferredTime"
                    className="block text-sm font-medium text-navy-deep mb-1.5"
                  >
                    Preferred Time{" "}
                    <span className="text-xs text-text-secondary">(Optional)</span>
                  </label>
                  <select
                    id="preferredTime"
                    className={inputClass}
                    {...register("preferredTime")}
                  >
                    <option value="">Select preferred slot</option>
                    {timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="solid"
                  size="lg"
                  disabled={isSubmitting}
                  className="w-full"
                >
                  {isSubmitting ? "Submitting Enquiry..." : "Submit Service Enquiry"}
                  {!isSubmitting && <ArrowRight className="w-4 h-4" />}
                </Button>
              </div>
            </form>
          </GlassCard>
        </div>

        {/* Right Column: WhatsApp & Contact Panel */}
        <div className="lg:col-span-5 space-y-6">
          {/* WhatsApp / Direct Contact Navy Card */}
          <div className="rounded-[28px] bg-gradient-to-br from-navy-deep via-navy-primary to-navy-secondary p-7 sm:p-8 text-white shadow-navy">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-semibold uppercase tracking-wider text-pale-blue mb-4">
              Direct Support
            </span>
            <h3 className="font-heading font-bold text-white text-xl mb-2">
              Prefer Messaging Directly?
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-6">
              Connect with our service desk to describe your laptop issue or ask
              about upgrade compatibility.
            </p>

            {whatsappHref ? (
              <Button variant="glass" size="lg" asChild className="w-full mb-4">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </Button>
            ) : (
              <Button variant="glass" size="lg" asChild className="w-full mb-4">
                <a href={`mailto:${SITE_CONFIG.email}`}>
                  <Mail className="w-4 h-4" />
                  Email {SITE_CONFIG.email}
                </a>
              </Button>
            )}

            <div className="pt-5 border-t border-white/15 space-y-3 text-sm text-slate-200">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-pale-blue shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              {SITE_CONFIG.phone && (
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-pale-blue shrink-0" />
                  <span>{SITE_CONFIG.phone}</span>
                </div>
              )}
              {SITE_CONFIG.address && (
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-pale-blue shrink-0 mt-0.5" />
                  <span>{SITE_CONFIG.address}</span>
                </div>
              )}
              {SITE_CONFIG.hours && (
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-pale-blue shrink-0" />
                  <span>{SITE_CONFIG.hours}</span>
                </div>
              )}
            </div>
          </div>

          {/* What Happens Next */}
          <GlassCard variant="tint" className="rounded-[26px] p-7">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-[14px] bg-navy-deep text-white flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="font-heading font-semibold text-navy-deep text-lg">
                What Happens Next
              </h3>
            </div>
            <ul className="space-y-3 text-sm text-text-secondary">
              <li className="flex items-start gap-2.5">
                <Info className="w-4 h-4 text-blue-accent shrink-0 mt-0.5" />
                <span>Our team reviews your enquiry and laptop model.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Info className="w-4 h-4 text-blue-accent shrink-0 mt-0.5" />
                <span>We confirm a convenient drop-off or inspection time.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Info className="w-4 h-4 text-blue-accent shrink-0 mt-0.5" />
                <span>
                  You receive a clear diagnosis and estimate before any repair
                  begins.
                </span>
              </li>
            </ul>
          </GlassCard>
        </div>
      </div>
    </Section>
  );
}

export default function BookPage() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main id="main-content" className="flex-1">
        {/* Hero */}
        <section className="relative bg-navy-deep pt-32 pb-16 sm:pt-36 sm:pb-20 overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(57,119,197,0.3),transparent_60%)] pointer-events-none"
          />
          <div className="section-inner relative z-10">
            <SectionHeader
              eyebrow="Book Your Service"
              title="Let's Take Care of Your Laptop."
              description="Tell us about your laptop and the issue you're facing. We'll get back to you shortly."
              theme="dark"
              className="mb-0"
            />
          </div>
        </section>

        <Suspense
          fallback={
            <Section className="bg-bg-soft">
              <div className="glass rounded-[28px] p-12 text-center text-text-secondary">
                Loading booking form...
              </div>
            </Section>
          }
        >
          <BookingFormSection />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
