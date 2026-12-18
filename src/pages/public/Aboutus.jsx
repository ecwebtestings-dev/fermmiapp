import AboutCompanySection from "../aboutus/AboutCompany";
import AboutHero from "../aboutus/AboutHero";
import IntegratedCapabilities from "../aboutus/Capabilities";
import CompanyValuesSection from "../aboutus/CompanyValues";
import IndustriesWeServe from "../aboutus/Industriesserved";
import AboutProcessSection from "../aboutus/Process";


export default function Aboutus() {
  return (
    <>
     <AboutHero/> 
     <AboutCompanySection/>
     <CompanyValuesSection/>
     <IntegratedCapabilities/>
     <AboutProcessSection/>
     <IndustriesWeServe/>
    </>
  )
}
