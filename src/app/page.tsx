import { Navbar } from "@/components/navigation/navbar";
import { Hero } from "@/components/sections/hero";
import { TrustIndicators } from "@/components/sections/trust-indicators";
import { Services } from "@/components/sections/services";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { ServiceTimeline } from "@/components/sections/service-timeline";
import { Gallery } from "@/components/sections/gallery";
import { ReviewsCarousel } from "@/components/sections/reviews-carousel";
import { FAQ } from "@/components/sections/faq";
import { FinalCTA } from "@/components/sections/final-cta";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <TrustIndicators />
        <Services />
        <WhyChooseUs />
        <ServiceTimeline />
        <Gallery />
        <ReviewsCarousel />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
