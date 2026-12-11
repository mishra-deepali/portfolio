
import type { ReactNode } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

type MainLayoutProps = {
  children: ReactNode;
};

const MainLayout = ({ children }: MainLayoutProps) => {
  return (
    <div
      id="top"
      className="relative flex min-h-screen flex-col bg-[#FAF5EA] text-[#2B2B2E]"
    >
      <Navbar />

      <main className="flex-grow pt-[80px]">
        {children}
      </main>

      <Footer />
    </div>
  );
};

export default MainLayout;
