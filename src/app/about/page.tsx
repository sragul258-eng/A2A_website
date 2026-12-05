"use client";

import { Navbar } from "@/components/navigation/navbar";
import { Footer } from "@/components/sections/footer";
import { Section, SectionHeader } from "@/components/ui/section";
import { motion } from "framer-motion";
import { fadeInUp, slideInLeft } from "@/components/ui/motion";
import Image from "next/image";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        {/* Page hero */}
        <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-navy-deep">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,#183B67/40,transparent)]" />
          <div className="relative z-10 section-inner px-6 text-center">
            <SectionHeader
              eyebrow="About A2A Laptop Shopp"
              title="Built on Technical Expertise. Driven by Trust."
              className="text-center mx-auto"
            />
          </div>
        </section>

        {/* Who We Are */}
        <Section>
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 order-first lg:order-last">
              <motion.div
                variants={slideInLeft}
                initial="hidden"
                animate="visible"
                className="relative h-[500px] rounded-2xl overflow-hidden shadow-xl border border-border"
              >
                <Image
                  src="https://images.unsplash.com/photo-1555149133-09e916666ca8?q=80&w=1600&auto=format&fit=crop"
                  alt="A2A Laptop Shopp workshop"
                  fill
                  sizes="(max-width: 1024px) 100vw, 600px"
                  className="object-cover object-center"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/50 to-transparent" />
                <div className="absolute bottom-6 left-6 right-6">
                  <h3 className="text-xl font-heading font-bold text-white">
                    Professional workshop environment
                  </h3>
                </div>
              </motion.div>
            </div>
            <div className="lg:col-span-7 order-last lg:order-first space-y-6">
              <SectionHeader
                eyebrow="Who we are"
                title="Professional Laptop Care. Built on Trust."
                className="text-left"
              />
              <motion.div
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
                className="text-text-secondary leading-relaxed space-y-4"
              >
                <p>
                  A2A Laptop Shopp focuses on professional laptop servicing and
                  technical solutions. Our approach combines practical technical
                  knowledge, careful diagnosis, and clear customer
                  communication.
                </p>
                <p>
                  We understand that your laptop is essential to your work,
                  studies, and daily life. That's why every device that comes
                  through our doors receives careful attention from engineers
                  who take pride in doing the job properly.
                </p>
              </motion.div>
            </div>
          </div>
        </Section>

        {/* Mission & Vision */}
        <Section className="bg-bg-soft">
          <div className="grid md:grid-cols-2 gap-8">
            <GlassCard variant="soft" className="h-full">
              <motion.div variants={fadeInUp} initial="hidden" animate="visible">
                <h3 className="font-heading font-semibold text-navy-deep text-lg mb-3">
                  Our Mission
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  To provide reliable, affordable, and professional laptop
                  services while building long-term customer relationships
                  through quality work and transparent service.
                </p>
              </motion.div>
            </GlassCard>
            <GlassCard variant="soft" className="h-full">
              <motion.div variants={fadeInUp} initial="hidden" animate="visible" transition={{ delay: 0.1 }}>
                <h3 className="font-heading font-semibold text-navy-deep text-lg mb-3">
                  Our Vision
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  To become a trusted destination for laptop servicing and
                  technology solutions through technical expertise, continuous
                  improvement, and customer satisfaction.
                </p>
              </motion.div>
            </GlassCard>
          </div>
        </Section>

        {/* Core Values */}
        <Section>
          <SectionHeader
            eyebrow="What guides us"
            title="Our Core Values"
            description="Principles that shape how we work with every customer and every device."
          />
          <div className="grid md:grid-cols-3 gap-6">
            {[
              "Integrity",
              "Technical Quality",
              "Customer Trust",
              "Transparency",
              "Continuous Improvement",
            ].map((value) => (
              <motion.div
                key={value}
                variants={fadeInUp}
                initial="hidden"
                animate="visible"
                className="glass-soft rounded-2xl p-8 border border-border flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-accent/10 flex items-center justify-center text-blue-accent font-heading font-bold">
                  ◆
                </div>
                <span className="text-navy-deep font-medium">{value}</span>
              </motion.div>
            ))}
          </div>
        </Section>

        {/* Team placeholder */}
        <Section className="bg-bg-soft">
          <SectionHeader
            eyebrow="Our team"
            title="Meet the People Behind Your Laptop's Care."
            description="Team profiles will be added with genuine team member information and photos with consent."
          />
          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="glass-soft rounded-2xl p-8 border border-border text-center">
                <div className="w-16 h-16 rounded-full bg-border mx-auto mb-4 flex items-center justify-center text-text-secondary">
                  <span className="text-lg">👤</span>
                </div>
                <p className="text-sm font-medium text-navy-deep">Team Member</p>
                <p className="text-xs text-text-secondary mt-1">
                  Role coming soon
                </p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-text-secondary text-sm">
            Genuine team profiles and photos will be published with consent.
          </p>
        </Section>
      </main>
      <Footer />
    </div>
  );
}
