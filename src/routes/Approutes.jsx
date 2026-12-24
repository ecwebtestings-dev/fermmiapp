import {Routes,Route} from "react-router-dom"
import Home from "../pages/public/Home"
import Aboutus from "../pages/public/Aboutus";
import PublicLayout from "../layout/PublicLayout";
import Services from "../pages/public/Services";
import Appointments from "../pages/public/Appointments";
import Projects from "../pages/projects/Projects";
import ScrollToTop from "../components/public/ScrollPosition";
import NotFound from "../components/public/Notfound";


export default function Approutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<Aboutus />} />
          <Route path="/services" element={<Services />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/projects" element={<Projects />} />
        </Route>
      </Routes>
      <Routes>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}
