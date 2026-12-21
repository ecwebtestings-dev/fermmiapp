
import HeroSlider from "../../components/public/Slider";
import AboutPreview from "../home/Aboutpreview";
import FAQSection from "../home/Faq";
import ProjectsGallery from "../home/Gallery";
import IndustriesSection from "../home/Industrysection";
import InquirySection from "../home/Inquiry";
import SolutionsSection from "../home/Solutionsection";
import WhyChooseUs from "../home/Whyus";


export default function Home() {
  return (
    <main>
      <HeroSlider />
      <SolutionsSection />
      <WhyChooseUs />
      <IndustriesSection />
      <AboutPreview />
      <FAQSection />
      <InquirySection />
      <ProjectsGallery />
    </main>
  );
}
