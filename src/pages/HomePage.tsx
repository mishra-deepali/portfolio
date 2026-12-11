
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

const profileImage = `${import.meta.env.BASE_URL}images/profile-pic.jpg`;

const researchAreas = [
  {
    number: "01",
    title: "Medical AI",
    description:
      "Developing clinically grounded vision-language systems for medical image understanding, visual question answering and clinical reasoning.",
    tags: ["Medical VQA", "Clinical Reasoning", "Vision-Language Models"],
  },
  {
    number: "02",
    title: "Multimodal Intelligence",
    description:
      "Studying how machines can connect visual information, language and contextual knowledge to support more capable reasoning.",
    tags: ["Multimodal Learning", "LLMs", "Visual Reasoning"],
  },
  {
    number: "03",
    title: "Trustworthy AI Agents",
    description:
      "Exploring trusted AI agents through consent frameworks, authentication, authorization, delegation and portable memory.",
    tags: ["AI Agents", "Trust", "Consent Frameworks"],
  },
  {
    number: "04",
    title: "AI for Digital Public Infrastructure",
    description:
      "Investigating intelligent AI assistance and agentic systems for MOSIP and non-MOSIP pathways, with trust and observability at their core.",
    tags: ["AI4DPI", "MOSIP", "AI Observability"],
  },
];

const projects = [
  {
    number: "01",
    category: "DOCTORAL RESEARCH · MEDICAL AI",
    title: "SpineVision",
    subtitle: "Understanding spine X-rays through visual question answering.",
    description:
      "A clinically grounded study of spine X-ray VQA, expert-verified dataset development and multi-turn clinical reasoning.",
    metrics: [
      { value: "2,187", label: "Spine X-ray images" },
      { value: "8,272", label: "Expert-verified QA pairs" },
    ],
    tags: ["Medical VQA", "Dataset Development", "Clinical Reasoning"],
    link: "/research",
  },
  {
    number: "02",
    category: "MULTIMODAL LEARNING · RESEARCH",
    title: "DELTA-VQA",
    subtitle: "Reasoning about what changes across medical images.",
    description:
      "A longitudinal medical VQA research direction exploring cross-image differences, question-guided attention and visual reasoning.",
    metrics: [
      { value: "CIDA", label: "Cross-image difference attention" },
      { value: "QDT", label: "Question-guided token selection" },
    ],
    tags: ["Vision-Language", "Longitudinal VQA", "Attention"],
    link: "/research",
  },
  {
    number: "03",
    category: "AI4DPI · APPLIED RESEARCH",
    title: "AI for Digital Public Infrastructure",
    subtitle: "Exploring trusted intelligence for digital public services.",
    description:
      "Research on AI assistants and agents across MOSIP and non-MOSIP pathways, including consent, trust, authorization, delegation and observability.",
    metrics: [
      { value: "MOSIP", label: "Digital identity ecosystem" },
      { value: "AI4DPI", label: "Gates Foundation initiative" },
    ],
    tags: ["AI Agents", "Consent", "Trust Frameworks"],
    link: "/expertise",
  },
];

const journey = [
  {
    period: "2026 — Present",
    role: "Senior AI Research Scientist (Consultant)",
    organisation: "Asian Institute of Technology, Thailand",
    detail: "AI4DPI · Trustworthy AI · Intelligent Systems",
    current: true,
  },
  {
    period: "2023 — 2026",
    role: "Joint Doctoral Degree in Data Science & AI",
    organisation: "AIT, Thailand & IIT Kanpur, India",
    detail:
      "Doctoral research in medical AI, multimodal learning and visual question answering.",
    current: false,
  },
  {
    period: "Earlier",
    role: "Senior Software Engineer",
    organisation: "Itron",
    detail: "Four years of professional software engineering experience.",
    current: false,
  },
];

const Reveal = ({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
};

const SectionHeading = ({
  number,
  label,
  title,
  description,
}: {
  number: string;
  label: string;
  title: string;
  description?: string;
}) => (
  <div className="lg:sticky lg:top-32 lg:self-start">
    <p className="section-number mb-4">{number}</p>
    <p className="editorial-label">{label}</p>
    <h2 className="font-editorial mt-4 text-4xl leading-[1.08] text-[#6B1E2E] sm:text-5xl">
      {title}
    </h2>
    {description && (
      <p className="mt-5 max-w-sm text-sm leading-7 text-[#686166]">
        {description}
      </p>
    )}
  </div>
);

const HomePage = () => {
  const reduceMotion = useReducedMotion();

  return (
    <div className="overflow-hidden bg-[#FAF5EA] text-[#2B2B2E]">

      {/* HERO */}

      <section className="relative">
        <div className="editorial-container grid items-center gap-14 py-20 sm:py-24 lg:min-h-[680px] lg:grid-cols-12 lg:gap-10 lg:py-28">

          <motion.div
            className="order-2 lg:order-1 lg:col-span-7"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75 }}
          >
            <p className="editorial-label mb-7">
              Research · Artificial Intelligence · Innovation
            </p>

            <p className="mb-3 text-sm tracking-[0.12em] text-[#766B6C]">
              Welcome to my academic portfolio
            </p>

            <h1 className="font-editorial text-6xl leading-[0.98] tracking-[-0.035em] text-[#6B1E2E] sm:text-7xl lg:text-[88px]">
              Dr. Deepali
              <span className="mt-2 block italic">Mishra.</span>
            </h1>

            <div className="editorial-rule my-8 max-w-[150px]" />

            <h2 className="max-w-2xl font-editorial text-2xl leading-snug text-[#3B3436] sm:text-3xl">
              Exploring intelligent systems at the intersection of research
              and real-world challenges.
            </h2>

            <p className="mt-6 max-w-2xl text-[15px] leading-8 text-[#625B5D]">
              I am a doctoral graduate in Data Science and Artificial
              Intelligence, and a Senior AI Research Scientist (Consultant)
              at the Asian Institute of Technology, Thailand. My work spans
              medical AI, multimodal intelligence and trustworthy AI systems
              for Digital Public Infrastructure.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link to="/research" className="editorial-button">
                Explore my research <span aria-hidden="true">↗</span>
              </Link>

              <Link to="/cv" className="editorial-button-outline">
                View curriculum vitae
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.15em] text-[#85787A]">
              <span>Asian Institute of Technology</span>
              <span className="text-[#C9A0A4]">/</span>
              <span>IIT Kanpur</span>
              <span className="text-[#C9A0A4]">/</span>
              <span>Thailand · India</span>
            </div>
          </motion.div>

          <motion.div
            className="order-1 flex justify-center lg:order-2 lg:col-span-5 lg:justify-end"
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15 }}
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[400px]">
              <div className="absolute -right-3 -top-3 h-full w-full border border-[#C9A0A4] sm:-right-5 sm:-top-5" />

              <div className="portrait-arch relative aspect-[4/5] overflow-hidden bg-[#F2E9DA]">
                <img
                  src={profileImage}
                  alt="Portrait of Dr. Deepali Mishra"
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#C9A0A4] pt-4">
                <p className="editorial-label">Researcher & Scientist</p>
                <p className="font-editorial text-lg italic text-[#6B1E2E]">
                  Data Science & AI
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ABOUT */}

      <section className="section-sand border-y border-[#C9A0A4]/60">
        <div className="editorial-container grid gap-10 py-20 lg:grid-cols-12 lg:gap-16 lg:py-24">
          <div className="lg:col-span-4">
            <SectionHeading
              number="i."
              label="A little about me"
              title="Research with a purpose."
            />
          </div>

          <Reveal>
            <div className="lg:col-span-8">
              <p className="font-editorial text-2xl leading-relaxed text-[#6B1E2E] sm:text-3xl">
                I am interested in building AI systems that do more than
                process information — systems that can understand, reason
                and support meaningful decisions.
              </p>

              <div className="mt-7 grid gap-6 text-sm leading-8 text-[#625B5D] sm:grid-cols-2">
                <p>
                  My academic journey brought together doctoral research
                  at the Asian Institute of Technology and IIT Kanpur.
                  My thesis, <em>SpineVision</em>, investigated clinically
                  grounded visual question answering for spine X-rays,
                  including dataset development and multi-turn reasoning.
                </p>

                <p>
                  My current work extends into trustworthy AI and Digital
                  Public Infrastructure. At AIT, I contribute to research
                  exploring AI assistants and agents, consent-driven
                  interactions and observability for digital public services.
                </p>
              </div>

              <Link
                to="/about"
                className="editorial-link mt-8 inline-flex items-center gap-3"
              >
                More about my journey <span>↗</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* RESEARCH AREAS */}

      <section className="section-ivory">
        <div className="editorial-container grid gap-10 py-20 lg:grid-cols-12 lg:gap-16 lg:py-24">
          <div className="lg:col-span-4">
            <SectionHeading
              number="ii."
              label="Research interests"
              title="Questions that guide my work."
              description="My research connects clinical intelligence, multimodal learning and trustworthy AI applications."
            />
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#C9A0A4]/70 border-y border-[#C9A0A4]/70">
              {researchAreas.map((area, index) => (
                <Reveal key={area.number} delay={index * 0.06}>
                  <article className="py-7 sm:py-8">
                    <div className="flex items-start gap-5">
                      <span className="pt-1 text-xs tracking-widest text-[#A77B82]">
                        {area.number}
                      </span>

                      <div className="min-w-0 flex-1">
                        <h3 className="font-editorial text-2xl text-[#6B1E2E] sm:text-3xl">
                          {area.title}
                        </h3>

                        <p className="mt-3 max-w-2xl text-sm leading-7 text-[#625B5D]">
                          {area.description}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                          {area.tags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] uppercase tracking-[0.12em] text-[#8A7376]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <Link
              to="/research"
              className="editorial-link mt-8 inline-flex items-center gap-3"
            >
              Discover my research <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* RESEARCH APPROACH */}

      <section className="section-sand border-y border-[#C9A0A4]/60">
        <div className="editorial-container grid gap-10 py-20 lg:grid-cols-12 lg:gap-16 lg:py-24">
          <div className="lg:col-span-4">
            <SectionHeading
              number="iii."
              label="Research perspective"
              title="From understanding to application."
            />
          </div>

          <Reveal>
            <div className="lg:col-span-8">
              <p className="max-w-2xl text-sm leading-8 text-[#625B5D]">
                Across my research, I am interested in connecting the
                foundations of intelligent systems with the requirements
                of practical and responsible applications.
              </p>

              <div className="mt-9 grid gap-0 border-y border-[#C9A0A4]/70 sm:grid-cols-2">
                <div className="py-8 sm:pr-8 sm:border-r sm:border-[#C9A0A4]/70">
                  <p className="editorial-label">01 / Scientific foundations</p>
                  <h3 className="font-editorial mt-4 text-3xl text-[#6B1E2E]">
                    Understanding intelligence
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[#625B5D]">
                    Multimodal representations, visual understanding,
                    language, clinical reasoning and evaluation.
                  </p>
                </div>

                <div className="py-8 sm:pl-8">
                  <p className="editorial-label">02 / Applied systems</p>
                  <h3 className="font-editorial mt-4 text-3xl text-[#6B1E2E]">
                    Building trusted applications
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-[#625B5D]">
                    AI agents, consent-aware delegation, trust frameworks,
                    observability and digital public infrastructure.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SELECTED WORK */}

      <section className="section-ivory">
        <div className="editorial-container grid gap-10 py-20 lg:grid-cols-12 lg:gap-16 lg:py-24">
          <div className="lg:col-span-4">
            <SectionHeading
              number="iv."
              label="Selected work"
              title="Research in practice."
              description="A selection of doctoral research and ongoing applied research initiatives."
            />
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#C9A0A4]/70 border-y border-[#C9A0A4]/70">
              {projects.map((project, index) => (
                <Reveal key={project.number} delay={index * 0.07}>
                  <article className="py-8 sm:py-9">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="editorial-label">
                        {project.category}
                      </span>
                      <span className="text-xs text-[#A77B82]">
                        {project.number}
                      </span>
                    </div>

                    <h3 className="font-editorial mt-4 text-3xl text-[#6B1E2E] sm:text-4xl">
                      {project.title}
                    </h3>

                    <p className="mt-2 font-medium text-[#51484A]">
                      {project.subtitle}
                    </p>

                    <p className="mt-4 max-w-2xl text-sm leading-7 text-[#625B5D]">
                      {project.description}
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-5 border-y border-[#C9A0A4]/60 py-5">
                      {project.metrics.map((metric) => (
                        <div key={metric.value}>
                          <p className="font-editorial text-2xl text-[#6B1E2E] sm:text-3xl">
                            {metric.value}
                          </p>
                          <p className="mt-1 text-xs leading-5 text-[#817477]">
                            {metric.label}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[10px] uppercase tracking-[0.12em] text-[#8A7376]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <Link
                      to={project.link}
                      className="editorial-link mt-6 inline-flex items-center gap-3"
                    >
                      Explore this work <span>↗</span>
                    </Link>
                  </article>
                </Reveal>
              ))}
            </div>

            <Link
              to="/research"
              className="editorial-link mt-8 inline-flex items-center gap-3"
            >
              View all research <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* PROFESSIONAL JOURNEY */}

      <section className="section-sand border-y border-[#C9A0A4]/60">
        <div className="editorial-container grid gap-10 py-20 lg:grid-cols-12 lg:gap-16 lg:py-24">
          <div className="lg:col-span-4">
            <SectionHeading
              number="v."
              label="Professional journey"
              title="A path across disciplines."
              description="From software engineering to doctoral research and applied AI."
            />
          </div>

          <div className="lg:col-span-8">
            <div className="border-y border-[#C9A0A4]/70">
              {journey.map((item, index) => (
                <Reveal key={item.role} delay={index * 0.08}>
                  <article className="grid gap-3 border-b border-[#C9A0A4]/60 py-7 last:border-b-0 sm:grid-cols-[150px_1fr] sm:gap-8">
                    <p className="editorial-label pt-1">
                      {item.period}
                    </p>

                    <div>
                      <h3 className="font-editorial text-2xl text-[#6B1E2E] sm:text-3xl">
                        {item.role}
                      </h3>

                      <p className="mt-2 text-sm font-medium text-[#51484A]">
                        {item.organisation}
                      </p>

                      <p className="mt-3 text-sm leading-7 text-[#756A6C]">
                        {item.detail}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>

            <Link
              to="/about"
              className="editorial-link mt-8 inline-flex items-center gap-3"
            >
              Read more about my background <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* CONTACT */}

      <section className="section-ivory">
        <div className="editorial-container grid gap-10 py-20 lg:grid-cols-12 lg:gap-16 lg:py-28">
          <div className="lg:col-span-4">
            <SectionHeading
              number="vi."
              label="Get in touch"
              title="Let's start a conversation."
            />
          </div>

          <Reveal>
            <div className="lg:col-span-8">
              <p className="font-editorial max-w-2xl text-3xl leading-relaxed text-[#6B1E2E] sm:text-4xl">
                I welcome conversations around research, collaboration and
                the responsible application of artificial intelligence.
              </p>

              <p className="mt-6 max-w-xl text-sm leading-8 text-[#625B5D]">
                If you are interested in medical AI, multimodal learning,
                trustworthy AI agents or Digital Public Infrastructure,
                I would be glad to connect.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="mailto:st124434@ait.asia"
                  className="editorial-button"
                >
                  Write to me <span aria-hidden="true">↗</span>
                </a>

                <a
                  href="https://www.linkedin.com/in/mishra-deepali/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-button-outline"
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
