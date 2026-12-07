import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/sections/footer";
import { Section, SectionHeader } from "@/components/ui/section";
import { SITE_CONFIG } from "@/lib/site-config";

export default function PrivacyPage() {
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
              title="Privacy Policy"
              description="How A2A Laptop Shopp collects, uses, and protects your information."
              theme="dark"
              className="mb-0"
            />
          </div>
        </section>

        <Section className="bg-bg-soft">
          <div className="glass rounded-[28px] p-8 sm:p-12 max-w-3xl mx-auto space-y-6 text-text-secondary leading-relaxed">
            <p>
              A2A Laptop Shopp respects your privacy. This privacy policy explains
              how we collect, use, and protect your personal information when you
              use our website and services.
            </p>
            <p>
              We collect only the information you voluntarily provide through our
              booking form, such as your name, mobile number, laptop details, and
              problem description. This information is used solely to respond to
              your service enquiry.
            </p>
            <p>
              We do not ask for or store your laptop passwords unnecessarily. Your
              device data remains on your device, and we handle devices with care
              and confidentiality.
            </p>
            <p>
              For questions about this privacy policy, contact us at{" "}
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
