
import type { ReactNode } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

type MainLayoutProps = {
  children: ReactNode;
};

const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div className="relative flex min-h-screen flex-col bg-[#080d18] text-white">
      <Navbar />

      <main className="flex-grow pt-[76px]">
        {children}
      </main>

      <Footer />
    </div>
  );
};

export default MainLayout;
