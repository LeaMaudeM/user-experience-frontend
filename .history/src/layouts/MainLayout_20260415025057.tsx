import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { HomeButton } from "../components/HomeButton";

function MainLayout() {
  return (
    <>
      <Header />
      <HomeButton />
      <Outlet />
      <Footer />
    </>
  );
}

export default MainLayout;
