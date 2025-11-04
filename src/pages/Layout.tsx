import MainHeader from "../components/Header/MainHeader";
import { Outlet } from "react-router-dom";
import Footer from "../components/Footer/Footer";

function Layout() {
  return (
    <div
      className="min-h-screen bg-gradient-to-b from-[#090B0C] via-[#070E14] to-[#032650] "
      style={{ backgroundAttachment: "fixed" }}
    >
      <div className="relative">
        <MainHeader />
        <Outlet />
        <Footer />
      </div>
    </div>
  );
}

export default Layout;
