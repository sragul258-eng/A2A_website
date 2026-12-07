"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Award,
  HeartHandshake,
  Eye,
  TrendingUp,
  ArrowRight,
  Users,
} from "lucide-react";
import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/sections/footer";
import { Section, SectionHeader } from "@/components/ui/section";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { SafeImage } from "@/components/ui/safe-image";
import {
  fadeInUp,
  slideInLeft,
  staggerChildren,
  viewportOnce,
} from "@/components/ui/motion";
import { SITE_IMAGES } from "@/lib/images";

const coreValues = [
  {
    icon: ShieldCheck,
    title: "Integrity",
    description: "Honest diagnostics and ethical recommendations on every repair.",
  },
  {
    icon: Award,
    title: "Technical Quality",
    description: "Careful workmanship, proper ESD handling, and thorough testing.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Trust",
    description: "Respecting your device, your data privacy, and your time.",
  },
  {
    icon: Eye,
    title: "Transparency",
    description: "Clear explanations and estimates before any work proceeds.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Improvement",
    description: "Staying current with modern laptop architectures and tools.",
  },
];

export default function AboutPage() {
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
              eyebrow="About A2A Laptop Shopp"
              title="Built on Technical Expertise. Driven by Trust."
              description="Dedicated to reliable laptop servicing, clear communication, and long-term customer relationships."
              theme="dark"
              className="mb-0"
            />
          </div>
        </section>

        {/* Brand Story */}
        <Section className="bg-white">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionHeader
                eyebrow="Who We Are"
                title="Professional Laptop Care. Built on Trust."
                align="left"
                className="mb-6"
              />
              <motion.div
                variants={fadeInUp}
                initial="hidden"
                whileInView="visible"
                viewport={viewportOnce}
                className="space-y-4 text-text-secondary text-base sm:text-lg leading-relaxed"
              >
                <p>
                  A2A Laptop Shopp focuses on professional laptop servicing and
                  practical technical solutions. Our approach combines solid
                  hardware knowledge, careful root-cause diagnosis, and clear
                  customer communication.
                </p>
                <p>
                  We understand that your laptop is essential to your work,
                  studies, and daily life. That is why every device we receive is
                  inspected methodically and serviced with genuine care.
                </p>
              </motion.div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button variant="solid" size="lg" asChild>
                  <Link href="/book">
                    Book a Service
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/services">Explore Services</Link>
                </Button>
              </div>
            </div>

            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className="lg:col-span-5"
            >
              <div className="relative h-[380px] sm:h-[460px] rounded-[28px] overflow-hidden border border-border shadow-glass">
                <SafeImage
                  src={SITE_IMAGES.about.story.src}
                  alt={SITE_IMAGES.about.story.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 520px"
                  className="object-cover object-center"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-navy-deep/20 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 glass-navy rounded-[20px] p-5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-pale-blue/80 block mb-1">
                    Illustrative Hardware Photography
                  </span>
                  <h3 className="text-lg font-heading font-bold text-white">
                    Precision Diagnostics &amp; Care
                  </h3>
                </div>
              </div>
            </motion.div>
          </div>
        </Section>

        {/* Mission & Vision */}
        <Section className="bg-bg-soft">
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            <GlassCard variant="tint" className="p-8 h-full flex flex-col">
              <span className="eyebrow mb-3">Our Mission</span>
              <h2 className="font-heading font-bold text-navy-deep text-2xl mb-4">
                Reliable &amp; Transparent Servicing
              </h2>
              <p className="text-text-secondary leading-relaxed">
                To provide reliable, affordable, and professional laptop
                services while building long-term customer relationships through
                quality workmanship and transparent communication.
              </p>
            </GlassCard>

            <GlassCard variant="tint" className="p-8 h-full flex flex-col">
              <span className="eyebrow mb-3">Our Vision</span>
              <h2 className="font-heading font-bold text-navy-deep text-2xl mb-4">
                A Trusted Destination for Laptop Care
              </h2>
              <p className="text-text-secondary leading-relaxed">
                To become a trusted destination for laptop servicing and
                technology solutions through technical expertise, continuous
                improvement, and consistent customer satisfaction.
              </p>
            </GlassCard>
          </div>
        </Section>

        {/* Core Values */}
        <Section className="bg-white">
          <SectionHeader
            eyebrow="What Guides Us"
            title="Our Core Values"
            description="Principles that shape how we work with every customer and every device."
          />

          <motion.div
            variants={staggerChildren}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-wrap justify-center gap-6"
          >
            {coreValues.map((value) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={value.title}
                  variants={fadeInUp}
                  className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] glass-soft rounded-[24px] p-7 flex items-start gap-4 hover:shadow-glass transition-shadow"
                >
                  <div className="w-11 h-11 rounded-[14px] bg-navy-deep text-white flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-semibold text-navy-deep text-lg mb-1.5">
                      {value.title}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </Section>

        {/* Team Notice */}
        <Section className="bg-bg-soft">
          <div className="glass rounded-[28px] p-8 sm:p-12 text-center max-w-3xl mx-auto">
            <div className="w-14 h-14 rounded-[18px] bg-pale-blue text-navy-deep flex items-center justify-center mx-auto mb-5">
              <Users className="w-7 h-7" />
            </div>
            <h2 className="font-heading font-bold text-navy-deep text-2xl mb-3">
              Meet the People Behind Your Laptop&apos;s Care
            </h2>
            <p className="text-text-secondary leading-relaxed mx-auto max-w-xl">
              Genuine team member profiles and workshop photography will be
              published here with consent. We never use stock portraits to
              represent our engineers.
            </p>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
