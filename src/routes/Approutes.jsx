import {Routes,Route} from "react-router-dom"
import Home from "../pages/public/Home"
import Aboutus from "../pages/public/Aboutus";
import PublicLayout from "../layout/PublicLayout";
import Services from "../pages/public/Services";


export default function Approutes() {
  return (
    <>
      <Routes>
        <Route element={<PublicLayout/>}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<Aboutus />} />
          <Route path="/services" element={<Services/>} />
        </Route>
      </Routes>
    </>
  );
}
