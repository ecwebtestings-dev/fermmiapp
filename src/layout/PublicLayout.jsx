import { Outlet } from "react-router-dom";

import Header from "../components/public/Header";
import Footer from "../components/public/Footer";

const PublicLayout = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default PublicLayout;
