import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/sections/footer";
import { Section } from "@/components/ui/section";

export default function PrivacyPage() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        <Section>
          <h1 className="font-heading font-bold text-navy-deep text-2xl mb-6">
            Privacy Policy
          </h1>
          <p className="text-text-secondary leading-relaxed mb-6">
            A2A Laptop Shopp respects your privacy. This privacy policy explains
            how we collect, use, and protect your personal information when you
            use our website and services.
          </p>
          <p className="text-text-secondary leading-relaxed mb-6">
            We collect only the information you voluntarily provide through our
            booking form, such as your name, mobile number, laptop details, and
            problem description. This information is used solely to respond to
            your service enquiry.
          </p>
          <p className="text-text-secondary leading-relaxed mb-6">
            We do not ask for or store your laptop passwords. Your device data
            remains on your device, and we handle devices with care and
            confidentiality.
          </p>
          <p className="text-text-secondary leading-relaxed">
            For questions about this privacy policy, contact us at{' '}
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
