
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "About", path: "/about" },
    { name: "Research", path: "/research" },
    { name: "Expertise", path: "/expertise" },
    { name: "CV", path: "/cv" },
  ];

  const researchAreas = [
    "Medical AI & Clinical Intelligence",
    "Multimodal Learning",
    "Trustworthy AI & Agents",
    "AI for Digital Public Infrastructure",
  ];

  return (
    <footer className="relative overflow-hidden bg-[#080d18] text-white border-t border-white/[0.07]">

      {/* Subtle background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/[0.04] blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-violet-500/[0.04] blur-[100px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8">

        {/* Closing Message */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="py-16 md:py-20 border-b border-white/[0.08]"
        >
          <div className="max-w-3xl">
            <span className="text-xs font-semibold tracking-[0.25em] uppercase text-cyan-400">
              Let's Connect
            </span>

            <h2 className="mt-5 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-tight">
              Have an interesting problem?
              <span className="block text-slate-500 mt-2">
                Let's explore it together.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm md:text-base leading-relaxed text-slate-400">
              Interested in research collaborations, intelligent systems,
              medical AI, or building trustworthy AI for real-world impact?
              I'd love to hear from you.
            </p>

            <motion.a
              href="mailto:st124434@ait.asia"
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-3 mt-8 px-6 py-3 rounded-full bg-cyan-400 text-[#080d18] text-sm font-semibold hover:bg-cyan-300 transition-colors"
            >
              Get in touch
              <span aria-hidden="true">↗</span>
            </motion.a>
          </div>
        </motion.div>

        {/* Footer Main Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 py-14">

          {/* Identity */}
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl border border-cyan-400/30 bg-cyan-400/[0.08] flex items-center justify-center">
                <span className="text-cyan-300 font-semibold text-sm">DM</span>
              </div>

              <span className="text-lg font-semibold tracking-wide">
                Deepali Mishra
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm text-slate-400 leading-relaxed">
              Senior AI Research Scientist (Consultant) at the Asian Institute
              of Technology. Exploring intelligent systems at the intersection
              of research, reasoning, and real-world impact.
            </p>

            <p className="mt-4 text-xs tracking-wide text-slate-500">
              Data Science · Artificial Intelligence · Digital Public Infrastructure
            </p>
          </div>

          {/* Research Areas */}
          <div className="lg:col-span-4">
            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-slate-300 mb-6">
              Exploring
            </h3>

            <ul className="space-y-3">
              {researchAreas.map((area) => (
                <li
                  key={area}
                  className="text-sm text-slate-400 hover:text-cyan-300 transition-colors"
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation and Social */}
          <div className="lg:col-span-3">
            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-slate-300 mb-6">
              Navigate
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-slate-400 hover:text-cyan-300 transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="text-xs uppercase tracking-[0.2em] font-semibold text-slate-300 mt-9 mb-5">
              Find me elsewhere
            </h3>

            <div className="flex items-center gap-3">

              <motion.a
                href="https://github.com/mishra-deepali"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                whileHover={{ y: -4 }}
                className="w-10 h-10 rounded-xl border border-white/10 bg-white/[0.03] flex items-center justify-center text-slate-400 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
                  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.31-3.76-1.31-.5-1.3-1.24-1.64-1.24-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 .1.76 2.02 3.36 1.35.1-.73.4-1.23.73-1.52-2.47-.28-5.07-1.24-5.07-5.5 0-1.22.44-2.22 1.16-3-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.56 0c2.1-1.45 3.04-1.15 3.04-1.15.61 1.55.23 2.69.12 2.98.72.78 1.15 1.78 1.15 3 0 4.27-2.6 5.22-5.08 5.5.4.35.76 1.02.76 2.06v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
              </motion.a>

              <motion.a
                href="https://www.linkedin.com/in/mishra-deepali/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                whileHover={{ y: -4 }}
                className="w-10 h-10 rounded-xl border border-white/10 bg-white/[0.03] flex items-center justify-center text-slate-400 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor" aria-hidden="true">
                  <path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8 19H5V9h3ZM6.5 7.65a1.75 1.75 0 1 1 0-3.5 1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-4.87c0-1.16-.02-2.65-1.62-2.65-1.62 0-1.87 1.26-1.87 2.57V19h-3V9h2.88v1.37h.04A3.16 3.16 0 0 1 15.27 8c3.1 0 3.73 2.04 3.73 4.7Z" />
                </svg>
              </motion.a>

              <motion.a
                href="mailto:st124434@ait.asia"
                aria-label="Email"
                whileHover={{ y: -4 }}
                className="w-10 h-10 rounded-xl border border-white/10 bg-white/[0.03] flex items-center justify-center text-slate-400 hover:text-cyan-300 hover:border-cyan-400/40 transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </motion.a>

            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/[0.08] py-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-slate-500">
            © {currentYear} Deepali Mishra. All rights reserved.
          </p>

          <p className="text-xs text-slate-600">
            Researching ideas. Building intelligent systems.
          </p>

          <Link
            to="/"
            className="text-xs text-slate-500 hover:text-cyan-300 transition-colors"
          >
            Back to top ↑
          </Link>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
