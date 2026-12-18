
import HeroSlider from "../../components/public/Slider";
import AboutPreview from "../home/Aboutpreview";
import FAQSection from "../home/Faq";
import ProjectsGallery from "../home/Gallery";
import IndustriesSection from "../home/Industrysection";
import InquirySection from "../home/Inquiry";
import ProjectWorkflow from "../home/Projectworkflow";
import SolutionsSection from "../home/Solutionsection";
import TestimonialsSection from "../home/Testimonies";
import WhyChooseUs from "../home/Whyus";


export default function Home() {
  return (
    <main>
      <HeroSlider/>
      <SolutionsSection/>
      <WhyChooseUs/>
      <IndustriesSection/>
      <AboutPreview/>
      <ProjectWorkflow/>
      <InquirySection/>
      <FAQSection/>
      <ProjectsGallery/>
      <TestimonialsSection/>

    </main>
  )
}
