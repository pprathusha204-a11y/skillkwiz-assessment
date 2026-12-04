import Link from "next/link";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";
import LetterCarousel from "@/components/letter-carousel";

export default function HomePage() {
  return (
    <div className="bg-white">
      <section aria-label="SkillKwiz highlights" className="pt-[76px] sm:pt-[84px]">
        <LetterCarousel />
      </section>

      <section className="bg-[#f5f9ff] py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-5 md:grid-cols-2 md:px-8">
          <div>
            <p className="mb-3 font-semibold uppercase tracking-[0.16em] text-[#f73e5d]">SkillKwiz</p>
            <h1 className="mb-5 text-3xl font-bold leading-tight text-[#00418d] sm:text-4xl">Assessments in Secure Centers</h1>
            <p className="mb-7 max-w-xl text-gray-700">Skill assessments done with the utmost knowledge, integrity, trust, and accuracy.</p>
            <Link href="/services" className="inline-flex rounded-full bg-[#f73e5d] px-7 py-3 font-semibold text-white transition hover:bg-[#df2e4c]">Get Started</Link>
          </div>
          <div className="overflow-hidden rounded-2xl shadow-lg">
            <video className="aspect-video w-full bg-slate-900 object-cover" controls playsInline preload="metadata" poster="/images/homepage/call-center-img.png" aria-label="SkillKwiz assessment center video">
              <source src="/images/homepage/banner_video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      <div className="bg-[#f6c648] px-5 py-3 text-center text-[#00418d]">
        <h2 className="text-lg font-bold sm:text-xl">SkillKwiz – Verified Skills, Simplified Hiring</h2>
      </div>

      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <LoginSection />
    </div>
  );
}
