import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrackRecord from "@/components/TrackRecord";
import Partners from "@/components/Partners";
import AccredianEdge from "@/components/AccredianEdge";
import DomainExpertise from "@/components/DomainExpertise";
import CourseSegmentation from "@/components/CourseSegmentation";
import SkillEnhancement from "@/components/SkillEnhancement";
import CATFramework from "@/components/CATFramework";
import HowWeDeliver from "@/components/HowWeDeliver";
import FAQ from "@/components/FAQ";
import Testimonials from "@/components/Testimonials";
import CTABanner from "@/components/CTABanner";
import LeadForm from "@/components/LeadForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="focus:outline-none" tabIndex={-1}>
        <Hero />
        <TrackRecord />
        <Partners />
        <AccredianEdge />
        <DomainExpertise />
        <CourseSegmentation />
        <SkillEnhancement />
        <CATFramework />
        <HowWeDeliver />
        <FAQ />
        <Testimonials />
        <CTABanner />
        <LeadForm />
      </main>
      <Footer />
    </>
  );
}
