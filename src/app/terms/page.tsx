import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/sections/footer";
import { Section, SectionHeader } from "@/components/ui/section";
import { SITE_CONFIG } from "@/lib/site-config";

export default function TermsPage() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main id="main-content" className="flex-1">
        <section className="relative bg-navy-deep pt-32 pb-14 sm:pt-36 sm:pb-16 overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(57,119,197,0.28),transparent_60%)] pointer-events-none"
          />
          <div className="section-inner relative z-10">
            <SectionHeader
              eyebrow="Legal"
              title="Terms and Conditions"
              description="Service enquiry terms, estimates, and repair guidelines for A2A Laptop Shopp."
              theme="dark"
              className="mb-0"
            />
          </div>
        </section>

        <Section className="bg-bg-soft">
          <div className="glass rounded-[28px] p-8 sm:p-12 max-w-3xl mx-auto space-y-6 text-text-secondary leading-relaxed">
            <p>
              Welcome to A2A Laptop Shopp. These terms and conditions govern your
              use of our website and services.
            </p>
            <p>
              All service enquiries submitted through our booking form are
              requests for service, not confirmed appointments. Appointment
              confirmation occurs only after our team reviews and accepts your
              request.
            </p>
            <p>
              We provide transparent estimates before any repair work begins.
              Work proceeds only with your approval. Pricing may vary based on
              the laptop model, issue, and parts required.
            </p>
            <p>
              For questions about these terms, contact us at{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-blue-accent font-medium hover:underline"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
