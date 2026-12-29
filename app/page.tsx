import Banner from "@/components/banner";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import VideoSection from "@/components/video-section";
import SampleReportsSection from "@/components/sample-reports-section";
import TestimonialsSection from "@/components/testimonials-section";
import LoginSection from "@/components/login-section";

export default function HomePage() {
  return (
    <div className="bg-white">
      <Banner />
      <AuthenticateSkillsSection />
      <WhyChooseSection />
      <VideoSection />
      <SampleReportsSection />
      <TestimonialsSection />
      <LoginSection />
    </div>
  );
}
