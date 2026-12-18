import ServicesCTA from "../services/CallToAction";
import ServicesShowcase from "../services/ServiceShowcase";
import ServicesHero from "../services/Serviceslandingpage";


export default function Services() {
  return (
    <div>
      <ServicesHero/>
      <ServicesShowcase/>
    <ServicesCTA/>
    </div>
  )
}
