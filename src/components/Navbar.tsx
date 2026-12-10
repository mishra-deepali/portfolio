
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Research", path: "/research" },
  { name: "Expertise", path: "/expertise" },
  { name: "CV", path: "/cv" },
];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#080d18]/90 backdrop-blur-xl border-b border-white/[0.08] shadow-lg shadow-black/10"
          : "bg-[#080d18]/70 backdrop-blur-md border-b border-white/[0.04]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="h-[76px] flex items-center justify-between">

          {/* Brand */}
          <Link
            to="/"
            className="group flex items-center gap-3"
            aria-label="Deepali Mishra - Home"
          >
            <div className="relative w-9 h-9 rounded-xl border border-cyan-400/30 flex items-center justify-center bg-cyan-400/[0.08] group-hover:bg-cyan-400/[0.15] transition-colors">
              <span className="text-cyan-300 text-sm font-semibold tracking-tight">
                DM
              </span>
              <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 rounded-full bg-cyan-400 border-2 border-[#080d18]" />
            </div>

            <div className="leading-tight">
              <span className="block text-[15px] font-semibold tracking-wide text-white">
                Deepali Mishra
              </span>
              <span className="block text-[10px] tracking-[0.19em] uppercase text-slate-500 mt-1">
                AI Research Scientist
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                aria-current={isActive(link.path) ? "page" : undefined}
                className="relative px-4 py-2 text-[13px] font-medium group"
              >
                <span
                  className={`transition-colors duration-200 ${
                    isActive(link.path)
                      ? "text-cyan-300"
                      : "text-slate-400 group-hover:text-white"
                  }`}
                >
                  {link.name}
                </span>

                {isActive(link.path) && (
                  <motion.span
                    layoutId="navbar-active-indicator"
                    className="absolute left-4 right-4 -bottom-[18px] h-[2px] rounded-full bg-cyan-400"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}
              </Link>
            ))}
          </nav>

          {/* Desktop status */}
          <div className="hidden lg:flex items-center gap-2 text-xs text-slate-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>Open to research collaborations</span>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl border border-white/10 text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            <div className="w-5 flex flex-col gap-[5px]">
              <motion.span
                animate={
                  isMenuOpen
                    ? { rotate: 45, y: 7 }
                    : { rotate: 0, y: 0 }
                }
                className="block h-[1.5px] w-5 bg-current rounded-full"
              />
              <motion.span
                animate={{ opacity: isMenuOpen ? 0 : 1 }}
                className="block h-[1.5px] w-5 bg-current rounded-full"
              />
              <motion.span
                animate={
                  isMenuOpen
                    ? { rotate: -45, y: -7 }
                    : { rotate: 0, y: 0 }
                }
                className="block h-[1.5px] w-5 bg-current rounded-full"
              />
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.nav
              id="mobile-navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="md:hidden overflow-hidden border-t border-white/[0.07]"
              aria-label="Mobile navigation"
            >
              <div className="py-4 flex flex-col gap-1">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.path}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.045 }}
                  >
                    <Link
                      to={link.path}
                      aria-current={isActive(link.path) ? "page" : undefined}
                      className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm transition-colors ${
                        isActive(link.path)
                          ? "text-cyan-300 bg-cyan-400/[0.08]"
                          : "text-slate-400 hover:text-white hover:bg-white/[0.04]"
                      }`}
                    >
                      {link.name}
                      {isActive(link.path) && (
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      )}
                    </Link>
                  </motion.div>
                ))}

                <div className="flex items-center gap-2 px-4 pt-4 mt-2 border-t border-white/[0.07] text-xs text-slate-500">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  Open to research collaborations
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Navbar;
