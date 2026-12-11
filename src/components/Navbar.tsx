
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

const navLinks = [
  { name: "About", path: "/about" },
  { name: "CV", path: "/cv" },
  { name: "Research", path: "/research" },
  { name: "Publications", path: "/publications" },
  { name: "Expertise", path: "/expertise" },
  { name: "News", path: "/news" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname === path ||
      location.pathname.startsWith(`${path}/`);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 border-b border-[#C9A0A4] transition-colors duration-300 ${
        isScrolled
          ? "bg-[#FAF5EA]/98 shadow-sm"
          : "bg-[#FAF5EA]"
      }`}
    >
      <div className="editorial-container">

        {/* Top double rule */}
        <div className="pt-[7px]">
          <div className="h-px bg-[#6B1E2E]" />
          <div className="mt-[3px] h-px bg-[#6B1E2E]" />
        </div>

        {/* Main navigation */}
        <div className="flex h-[57px] items-center justify-between gap-4">

          {/* Editorial brand */}
          <Link
            to="/"
            aria-label="Dr. Deepali Mishra - Home"
            className="group flex shrink-0 items-center gap-3"
          >
            <span className="font-editorial text-[29px] italic leading-none text-[#6B1E2E] transition-opacity group-hover:opacity-70">
              DM
            </span>

            <span className="h-8 w-px bg-[#C9A0A4]" />

            <span className="flex flex-col leading-tight">
              <span className="font-editorial text-[17px] font-semibold text-[#6B1E2E]">
                Dr. Deepali Mishra
              </span>
              <span className="mt-1 text-[8px] font-semibold uppercase tracking-[0.16em] text-[#756D68]">
                AI Research Scientist
              </span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav
            className="hidden items-center gap-5 xl:flex"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => {
              const active = isActive(link.path);

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 text-[10px] font-semibold uppercase tracking-[0.09em] transition-colors duration-200 ${
                    active
                      ? "text-[#6B1E2E]"
                      : "text-[#494144] hover:text-[#6B1E2E]"
                  }`}
                >
                  {link.name}

                  <span
                    className={`absolute bottom-0 left-0 h-px bg-[#6B1E2E] transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}

            <a
              href="mailto:st124434@ait.asia"
              className="border-l border-[#C9A0A4] pl-5 text-[10px] font-semibold uppercase tracking-[0.09em] text-[#6B1E2E] transition-opacity hover:opacity-65"
            >
              Contact
            </a>
          </nav>

          {/* Mobile / tablet menu button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="flex h-10 w-10 items-center justify-center border border-[#C9A0A4] text-[#6B1E2E] transition-colors hover:bg-[#F2E9DA] xl:hidden"
            aria-label={
              isMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            <span className="flex w-5 flex-col gap-[5px]">
              <motion.span
                animate={
                  isMenuOpen
                    ? { rotate: 45, y: 6.5 }
                    : { rotate: 0, y: 0 }
                }
                className="h-px w-5 bg-current"
              />
              <motion.span
                animate={{ opacity: isMenuOpen ? 0 : 1 }}
                className="h-px w-5 bg-current"
              />
              <motion.span
                animate={
                  isMenuOpen
                    ? { rotate: -45, y: -6.5 }
                    : { rotate: 0, y: 0 }
                }
                className="h-px w-5 bg-current"
              />
            </span>
          </button>
        </div>

        {/* Bottom double rule */}
        <div className="pb-[7px]">
          <div className="h-px bg-[#6B1E2E]" />
          <div className="mt-[3px] h-px bg-[#6B1E2E]" />
        </div>

        {/* Mobile navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              id="mobile-navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-[#C9A0A4] xl:hidden"
              aria-label="Mobile navigation"
            >
              <div className="grid grid-cols-2 gap-x-6 py-4 sm:grid-cols-3">
                {navLinks.map((link, index) => {
                  const active = isActive(link.path);

                  return (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.035 }}
                    >
                      <Link
                        to={link.path}
                        aria-current={active ? "page" : undefined}
                        className={`flex items-center justify-between border-b border-[#E7D9D3] py-3 text-[11px] font-semibold uppercase tracking-[0.1em] ${
                          active
                            ? "text-[#6B1E2E]"
                            : "text-[#494144] hover:text-[#6B1E2E]"
                        }`}
                      >
                        {link.name}
                        {active && (
                          <span className="h-1.5 w-1.5 rounded-full bg-[#6B1E2E]" />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}

                <a
                  href="mailto:st124434@ait.asia"
                  className="col-span-2 mt-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B1E2E] sm:col-span-3"
                >
                  Get in touch →
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Navbar;
