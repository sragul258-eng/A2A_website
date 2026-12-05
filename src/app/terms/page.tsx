import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/sections/footer";
import { Section } from "@/components/ui/section";

export default function TermsPage() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        <Section>
          <h1 className="font-heading font-bold text-navy-deep text-2xl mb-6">
            Terms and Conditions
          </h1>
          <p className="text-text-secondary leading-relaxed mb-6">
            Welcome to A2A Laptop Shopp. These terms and conditions govern your
            use of our website and services.
          </p>
          <p className="text-text-secondary leading-relaxed mb-6">
            All service enquiries submitted through our booking form are
            requests for service, not confirmed appointments. Appointment
            confirmation occurs only after our team reviews and accepts your
            request.
          </p>
          <p className="text-text-secondary leading-relaxed mb-6">
            We provide transparent estimates before any repair work begins. Work
            proceeds only with your approval. Pricing may vary based on the
            laptop model, issue, and parts required.
          </p>
          <p className="text-text-secondary leading-relaxed">
            For questions about these terms, contact us at{' '}
            <a href="mailto:a2alaptopshopp@gmail.com" className="text-blue-accent hover:underline">
              a2alaptopshopp@gmail.com
            </a>
          </p>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
