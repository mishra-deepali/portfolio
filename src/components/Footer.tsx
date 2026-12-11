
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: "About", path: "/about" },
    { name: "Curriculum Vitae", path: "/cv" },
    { name: "Research", path: "/research" },
    { name: "Publications", path: "/publications" },
    { name: "Expertise", path: "/expertise" },
    { name: "News", path: "/news" },
  ];

  const researchAreas = [
    "Medical AI & Clinical Intelligence",
    "Multimodal Learning",
    "Trustworthy AI & Agents",
    "AI for Digital Public Infrastructure",
  ];

  return (
    <footer className="bg-[#F2E9DA] text-[#2B2B2E]">

      <div className="editorial-container">

        {/* Closing invitation */}
        <motion.section
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="border-b border-[#C9A0A4] py-16 md:py-20"
        >
          <div className="grid grid-cols-1 gap-8 md:grid-cols-[0.8fr_1.5fr] md:gap-12">

            <div>
              <span className="editorial-label">
                A Note on Collaboration
              </span>
              <p className="section-number mt-3">VII.</p>
              <h2 className="mt-2 text-3xl md:text-4xl">
                Contact
              </h2>
            </div>

            <div>
              <h3 className="max-w-2xl text-4xl leading-[1.08] sm:text-5xl md:text-6xl">
                Let's explore ideas that make a difference.
              </h3>

              <p className="mt-6 max-w-xl text-sm leading-7 text-[#625A57] md:text-base">
                I welcome conversations around research collaborations,
                medical artificial intelligence, multimodal learning,
                trustworthy AI systems and digital public infrastructure.
              </p>

              <a
                href="mailto:st124434@ait.asia"
                className="editorial-button mt-7"
              >
                Get in touch <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </motion.section>


        {/* Main footer content */}
        <div className="grid grid-cols-1 gap-12 py-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_0.8fr] lg:gap-16">

          {/* Identity */}
          <div>
            <Link
              to="/"
              aria-label="Dr. Deepali Mishra - Home"
              className="inline-flex items-center gap-3"
            >
              <span className="font-editorial text-4xl italic text-[#6B1E2E]">
                DM
              </span>

              <span className="h-10 w-px bg-[#C9A0A4]" />

              <span className="flex flex-col">
                <span className="font-editorial text-xl font-semibold text-[#6B1E2E]">
                  Dr. Deepali Mishra
                </span>
                <span className="editorial-label mt-1 text-[9px]">
                  Research · Intelligence · Impact
                </span>
              </span>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-[#625A57]">
              Senior AI Research Scientist (Consultant) at the Asian Institute
              of Technology, Thailand. Working across medical AI, multimodal
              intelligence and trustworthy AI for digital public infrastructure.
            </p>

            <p className="mt-5 text-xs leading-6 tracking-wide text-[#756D68]">
              Data Science · Artificial Intelligence · Digital Public Infrastructure
            </p>
          </div>


          {/* Research interests */}
          <div>
            <h3 className="editorial-label mb-5">
              Research Interests
            </h3>

            <ul className="space-y-3">
              {researchAreas.map((area) => (
                <li
                  key={area}
                  className="text-sm leading-6 text-[#625A57] transition-colors hover:text-[#6B1E2E]"
                >
                  {area}
                </li>
              ))}
            </ul>
          </div>


          {/* Navigation and social */}
          <div>
            <h3 className="editorial-label mb-5">
              Explore
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="editorial-link text-sm text-[#625A57] hover:text-[#6B1E2E]"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="editorial-label mb-5 mt-9">
              Elsewhere
            </h3>

            <div className="flex flex-wrap gap-5">
              <a
                href="https://github.com/mishra-deepali"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-sm"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/mishra-deepali/"
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-sm"
              >
                LinkedIn ↗
              </a>

              <a
                href="mailto:st124434@ait.asia"
                className="editorial-link text-sm"
              >
                Email ↗
              </a>
            </div>
          </div>
        </div>


        {/* Bottom double rule */}
        <div className="pb-4">
          <div className="h-px bg-[#6B1E2E]" />
          <div className="mt-[3px] h-px bg-[#6B1E2E]" />
        </div>

        {/* Copyright */}
        <div className="flex flex-col justify-between gap-4 py-5 text-xs text-[#756D68] sm:flex-row sm:items-center">

          <p>
            © {currentYear} Dr. Deepali Mishra. All rights reserved.
          </p>

          <p className="font-editorial text-base italic text-[#6B1E2E]">
            Researching ideas. Advancing intelligence.
          </p>

          <a
            href="#top"
            onClick={(event) => {
              event.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="editorial-link"
          >
            Back to top ↑
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
