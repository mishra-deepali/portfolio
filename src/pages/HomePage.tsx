
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

const profileImage = `${import.meta.env.BASE_URL}images/profile-pic.jpg`;

const researchAreas = [
  {
    number: "01",
    title: "Medical AI",
    description:
      "Building clinically grounded vision-language systems for medical image understanding and clinical question answering.",
    tags: ["Medical VQA", "Clinical Reasoning", "Vision-Language Models"],
    color: "cyan",
  },
  {
    number: "02",
    title: "Multimodal Intelligence",
    description:
      "Exploring how AI systems can connect visual information, language, context and reasoning.",
    tags: ["Multimodal Learning", "LLMs", "Visual Reasoning"],
    color: "violet",
  },
  {
    number: "03",
    title: "Trustworthy AI Agents",
    description:
      "Investigating trusted AI agents through consent, authorization, delegation and portable memory.",
    tags: ["AI Agents", "Trust", "Consent Frameworks"],
    color: "blue",
  },
  {
    number: "04",
    title: "AI for Digital Public Infrastructure",
    description:
      "Exploring intelligent, consent-aware AI assistance and observability across digital public infrastructure.",
    tags: ["AI4DPI", "MOSIP", "AI Observability"],
    color: "emerald",
  },
];

const projects = [
  {
    number: "01",
    category: "MEDICAL AI · DOCTORAL RESEARCH",
    title: "SpineVision",
    subtitle: "Making spine X-rays more understandable to AI.",
    description:
      "A clinically grounded study of spine X-ray visual question answering, expert-verified dataset development and multi-turn reasoning.",
    metric: "2,187",
    metricLabel: "Spine X-rays",
    secondMetric: "8,272",
    secondLabel: "Expert-verified QA pairs",
    tags: ["Medical VQA", "Clinical Reasoning", "Dataset"],
    link: "/research",
    accent: "cyan",
  },
  {
    number: "02",
    category: "MULTIMODAL LEARNING · RESEARCH",
    title: "DELTA-VQA",
    subtitle: "Teaching AI to understand what changes between images.",
    description:
      "A longitudinal medical VQA research direction exploring cross-image differences, question-guided attention and visual reasoning.",
    metric: "CIDA",
    metricLabel: "Cross-image difference attention",
    secondMetric: "QDT",
    secondLabel: "Question-guided token selection",
    tags: ["Vision-Language", "Longitudinal VQA", "Attention"],
    link: "/research",
    accent: "violet",
  },
  {
    number: "03",
    category: "AI4DPI · APPLIED RESEARCH",
    title: "AI for Digital Public Infrastructure",
    subtitle: "Building trusted intelligence around digital public services.",
    description:
      "Exploring AI assistants and agents for MOSIP and non-MOSIP pathways, with consent, trust, authorization and observability at the core.",
    metric: "MOSIP",
    metricLabel: "Digital identity pathways",
    secondMetric: "AI4DPI",
    secondLabel: "Gates Foundation initiative",
    tags: ["AI Agents", "Consent", "Trust Framework"],
    link: "/expertise",
    accent: "emerald",
  },
];

const journey = [
  {
    period: "2026 — Present",
    role: "Senior AI Research Scientist (Consultant)",
    organisation: "Asian Institute of Technology",
    detail: "AI4DPI · Trustworthy AI · Intelligent Systems",
    current: true,
  },
  {
    period: "2023 — 2026",
    role: "Dual Doctoral Research",
    organisation: "AIT Thailand & IIT Kanpur",
    detail: "Data Science, AI and Medical Vision-Language Research",
  },
  {
    period: "Earlier",
    role: "Senior Software Engineer",
    organisation: "Itron",
    detail: "Four years of software engineering experience",
  },
];

const particles = [
  { left: "8%", top: "20%", delay: 0 },
  { left: "19%", top: "72%", delay: 1.2 },
  { left: "34%", top: "15%", delay: 0.5 },
  { left: "47%", top: "82%", delay: 1.8 },
  { left: "63%", top: "24%", delay: 0.8 },
  { left: "78%", top: "68%", delay: 1.5 },
  { left: "91%", top: "35%", delay: 0.3 },
];

const HomePage = () => {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative overflow-hidden bg-[#080d18] text-white">

      {/* HERO */}
      <section className="relative min-h-[calc(100vh-76px)] flex items-center">
        {/* Background atmosphere */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute w-[500px] h-[500px] rounded-full bg-cyan-500/[0.07] blur-[140px] -top-48 -left-40" />
          <div className="absolute w-[500px] h-[500px] rounded-full bg-violet-500/[0.08] blur-[140px] -bottom-48 right-0" />

          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(148,163,184,0.13) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.13) 1px, transparent 1px)",
              backgroundSize: "65px 65px",
              maskImage:
                "linear-gradient(to bottom, black, transparent 85%)",
            }}
          />

          {particles.map((particle, index) => (
            <motion.span
              key={index}
              className="absolute w-1 h-1 rounded-full bg-cyan-300"
              style={{
                left: particle.left,
                top: particle.top,
              }}
              animate={
                reduceMotion
                  ? {}
                  : {
                      y: [0, -18, 0],
                      opacity: [0.2, 0.8, 0.2],
                      scale: [1, 1.5, 1],
                    }
              }
              transition={{
                duration: 4 + index % 3,
                delay: particle.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <div className="relative max-w-7xl mx-auto w-full px-6 sm:px-8 py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center">

            {/* Introduction */}
            <motion.div
              className="lg:col-span-7 relative z-10"
              initial={reduceMotion ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-4 py-2 mb-9">
                <span className="w-2 h-2 rounded-full bg-cyan-400" />
                <span className="text-[11px] sm:text-xs uppercase tracking-[0.18em] text-cyan-200">
                  AI Research · Intelligent Systems · Real-world Impact
                </span>
              </div>

              <p className="text-sm text-slate-400 tracking-[0.25em] uppercase mb-4">
                Hello, I'm
              </p>

              <h1 className="text-5xl sm:text-6xl lg:text-[76px] font-semibold tracking-[-0.055em] leading-[1.04]">
                Deepali
                <span className="block bg-gradient-to-r from-cyan-300 via-blue-300 to-violet-400 bg-clip-text text-transparent">
                  Mishra.
                </span>
              </h1>

              <h2 className="mt-8 text-xl sm:text-2xl lg:text-[27px] leading-snug font-medium text-slate-200 max-w-2xl">
                Building intelligent systems that connect{" "}
                <span className="text-cyan-300">research</span> with{" "}
                <span className="text-violet-300">reality.</span>
              </h2>

              <p className="mt-6 text-base text-slate-400 leading-[1.9] max-w-2xl">
                I am a PhD graduate in Data Science and Artificial
                Intelligence, and a Senior AI Research Scientist (Consultant)
                at the Asian Institute of Technology, Thailand. My work
                explores medical AI, multimodal intelligence and trustworthy
                AI systems for Digital Public Infrastructure.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/research"
                  className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-xl bg-cyan-400 text-[#080d18] font-semibold text-sm hover:bg-cyan-300 transition-colors"
                >
                  Explore my research
                  <span className="transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>

                <Link
                  to="/cv"
                  className="inline-flex items-center gap-3 px-6 py-3.5 rounded-xl border border-white/15 bg-white/[0.03] text-white text-sm font-medium hover:bg-white/[0.08] transition-colors"
                >
                  View my CV
                  <span>↗</span>
                </Link>
              </div>

              <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-slate-500">
                <span>AIT Thailand</span>
                <span className="text-slate-700">◆</span>
                <span>IIT Kanpur, India</span>
                <span className="text-slate-700">◆</span>
                <span>AI4DPI</span>
              </div>
            </motion.div>

            {/* Portrait */}
            <motion.div
              className="lg:col-span-5 flex justify-center lg:justify-end"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.92, x: 25 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.2 }}
            >
              <div className="relative w-full max-w-[390px]">

                {/* Decorative rings */}
                <motion.div
                  className="absolute -inset-5 rounded-[38px] border border-cyan-400/20"
                  animate={reduceMotion ? {} : { rotate: [0, 2, 0] }}
                  transition={{ duration: 12, repeat: Infinity }}
                />

                <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full bg-violet-500/20 blur-3xl" />
                <div className="absolute -bottom-8 -left-8 w-32 h-32 rounded-full bg-cyan-500/20 blur-3xl" />

                <div className="relative rounded-[30px] border border-white/10 bg-gradient-to-br from-white/10 to-white/[0.02] p-3 shadow-2xl shadow-black/30">
                  <div className="relative overflow-hidden rounded-[22px] aspect-[4/5] bg-[#111b2c]">
                    <img
                      src={profileImage}
                      alt="Deepali Mishra"
                      className="absolute inset-0 w-full h-full object-cover object-center"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#080d18]/90 via-transparent to-transparent" />

                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <p className="text-xs tracking-[0.2em] uppercase text-cyan-300">
                        Research & Innovation
                      </p>
                      <p className="mt-2 text-xl font-semibold">
                        Exploring what's next.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating identity card */}
                <motion.div
                  className="absolute -left-8 sm:-left-16 top-12 max-w-[180px] rounded-2xl border border-white/10 bg-[#111b2c]/95 backdrop-blur-xl p-4 shadow-xl"
                  animate={reduceMotion ? {} : { y: [0, -8, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="text-xs text-slate-500">Academic milestone</div>
                  <div className="mt-2 text-2xl font-semibold text-cyan-300">
                    PhD
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    Data Science & AI
                  </div>
                </motion.div>

                <motion.div
                  className="absolute -right-3 sm:-right-9 bottom-20 rounded-2xl border border-white/10 bg-[#111b2c]/95 backdrop-blur-xl p-4 shadow-xl"
                  animate={reduceMotion ? {} : { y: [0, 8, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="text-xs text-slate-300">
                      AI Research
                    </span>
                  </div>
                  <div className="mt-2 text-sm font-medium text-white">
                    AIT Thailand
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            className="hidden md:flex items-center gap-3 mt-20 text-[10px] tracking-[0.25em] uppercase text-slate-600"
            animate={reduceMotion ? {} : { opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <span className="w-8 h-px bg-slate-600" />
            Scroll to explore
          </motion.div>
        </div>
      </section>

      {/* RESEARCH UNIVERSE */}
      <section className="relative border-t border-white/[0.06] py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mb-14"
          >
            <span className="text-xs uppercase tracking-[0.25em] text-cyan-400 font-semibold">
              Research Universe
            </span>

            <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight">
              Different problems.
              <span className="block text-slate-500 mt-2">
                One pursuit: intelligent systems.
              </span>
            </h2>

            <p className="mt-6 text-slate-400 leading-relaxed max-w-2xl">
              My research spans clinical intelligence and trustworthy AI.
              Across these domains, I explore how machines can understand
              complex information, reason responsibly and support real-world
              decisions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {researchAreas.map((area, index) => (
              <motion.div
                key={area.number}
                initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={reduceMotion ? {} : { y: -5 }}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] p-7 sm:p-8 hover:bg-white/[0.045] transition-colors"
              >
                <div
                  className={`absolute -top-20 -right-20 w-48 h-48 rounded-full blur-[80px] opacity-10 group-hover:opacity-20 transition-opacity ${
                    area.color === "cyan"
                      ? "bg-cyan-400"
                      : area.color === "violet"
                      ? "bg-violet-400"
                      : area.color === "blue"
                      ? "bg-blue-400"
                      : "bg-emerald-400"
                  }`}
                />

                <div className="relative">
                  <div className="flex justify-between items-start">
                    <span className="text-xs tracking-[0.2em] text-slate-600">
                      {area.number}
                    </span>
                    <span
                      className={`w-2 h-2 rounded-full ${
                        area.color === "cyan"
                          ? "bg-cyan-400"
                          : area.color === "violet"
                          ? "bg-violet-400"
                          : area.color === "blue"
                          ? "bg-blue-400"
                          : "bg-emerald-400"
                      }`}
                    />
                  </div>

                  <h3 className="mt-8 text-xl sm:text-2xl font-semibold text-white">
                    {area.title}
                  </h3>

                  <p className="mt-4 text-sm leading-relaxed text-slate-400">
                    {area.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-7">
                    {area.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] sm:text-xs px-3 py-1.5 rounded-full border border-white/[0.08] text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8">
            <Link
              to="/research"
              className="inline-flex items-center gap-3 text-sm text-cyan-300 hover:text-cyan-200 transition-colors"
            >
              Explore research directions <span>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FROM RESEARCH TO REAL WORLD */}
      <section className="relative py-24 lg:py-28 bg-[#0b1220] border-y border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">

          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-violet-300 font-semibold">
              From Research to Real World
            </span>

            <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight">
              Research that moves
              <span className="block text-slate-500 mt-2">
                beyond the laboratory.
              </span>
            </h2>

            <p className="mt-6 text-sm sm:text-base text-slate-400 leading-relaxed">
              From understanding medical images to exploring trustworthy
              AI agents, I am interested in turning advances in AI into
              systems that can be evaluated, trusted and applied.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-7 items-center">

            <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/[0.04] p-8">
              <span className="text-xs uppercase tracking-[0.2em] text-cyan-300">
                Scientific foundations
              </span>
              <h3 className="mt-5 text-2xl font-semibold">
                Understanding intelligence
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                Multimodal representations, visual understanding, language,
                clinical reasoning and question answering.
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {["Representation", "Reasoning", "Evaluation"].map((item) => (
                  <span key={item} className="px-3 py-1.5 rounded-full bg-cyan-400/10 text-cyan-200 text-xs">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex justify-center items-center">
              <motion.div
                className="w-14 h-14 rounded-full border border-white/10 bg-white/[0.04] flex items-center justify-center text-2xl text-cyan-300"
                animate={reduceMotion ? {} : { rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
              >
                ↔
              </motion.div>
            </div>

            <div className="rounded-2xl border border-violet-400/20 bg-violet-400/[0.04] p-8">
              <span className="text-xs uppercase tracking-[0.2em] text-violet-300">
                Applied intelligent systems
              </span>
              <h3 className="mt-5 text-2xl font-semibold">
                Building trusted applications
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-400">
                AI agents, consent-aware delegation, trust frameworks,
                observability and intelligent digital public infrastructure.
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {["Trust", "Consent", "Impact"].map((item) => (
                  <span key={item} className="px-3 py-1.5 rounded-full bg-violet-400/10 text-violet-200 text-xs">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SELECTED PROJECTS */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-cyan-400 font-semibold">
                Selected Work
              </span>
              <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight">
                Ideas in action.
              </h2>
              <p className="mt-5 max-w-2xl text-sm sm:text-base text-slate-400 leading-relaxed">
                A selection of research and applied initiatives connecting
                artificial intelligence with meaningful real-world problems.
              </p>
            </div>

            <Link
              to="/research"
              className="text-sm text-cyan-300 hover:text-cyan-200 whitespace-nowrap"
            >
              View all research →
            </Link>
          </div>

          <div className="space-y-5">
            {projects.map((project, index) => (
              <motion.div
                key={project.number}
                initial={reduceMotion ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl border border-white/[0.08] bg-white/[0.02] p-7 sm:p-9 hover:border-white/15 hover:bg-white/[0.035] transition-all"
              >
                <div className="lg:col-span-1">
                  <span className="text-sm text-slate-600 tracking-widest">
                    {project.number}
                  </span>
                </div>

                <div className="lg:col-span-6">
                  <span className="text-[10px] sm:text-xs tracking-[0.18em] text-slate-500 uppercase">
                    {project.category}
                  </span>

                  <h3 className="mt-4 text-2xl sm:text-3xl font-semibold group-hover:text-cyan-200 transition-colors">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm font-medium text-slate-300">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-slate-400 max-w-2xl">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mt-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] px-3 py-1.5 rounded-full border border-white/10 text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-white/[0.035] border border-white/[0.06] p-4">
                    <div className="text-xl sm:text-2xl font-semibold text-white">
                      {project.metric}
                    </div>
                    <div className="mt-2 text-xs leading-relaxed text-slate-500">
                      {project.metricLabel}
                    </div>
                  </div>

                  <div className="rounded-xl bg-white/[0.035] border border-white/[0.06] p-4">
                    <div className="text-xl sm:text-2xl font-semibold text-white">
                      {project.secondMetric}
                    </div>
                    <div className="mt-2 text-xs leading-relaxed text-slate-500">
                      {project.secondLabel}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-1 flex lg:justify-end">
                  <Link
                    to={project.link}
                    aria-label={`Explore ${project.title}`}
                    className="w-11 h-11 rounded-full border border-white/10 flex items-center justify-center text-slate-400 group-hover:text-cyan-300 group-hover:border-cyan-400/40 transition-all"
                  >
                    ↗
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROFESSIONAL JOURNEY */}
      <section className="py-24 lg:py-28 bg-[#0b1220] border-y border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">

            <div className="lg:col-span-5">
              <span className="text-xs uppercase tracking-[0.25em] text-cyan-400 font-semibold">
                The Journey
              </span>

              <h2 className="mt-5 text-3xl sm:text-4xl font-semibold tracking-tight">
                From engineering
                <span className="block text-slate-500 mt-2">
                  to AI research.
                </span>
              </h2>

              <p className="mt-6 text-sm text-slate-400 leading-relaxed max-w-md">
                My journey combines industry experience, doctoral research
                and interdisciplinary work across AI and digital public
                infrastructure.
              </p>

              <Link
                to="/about"
                className="inline-flex items-center gap-3 mt-8 text-sm text-cyan-300 hover:text-cyan-200"
              >
                More about my journey <span>→</span>
              </Link>
            </div>

            <div className="lg:col-span-7">
              <div className="relative border-l border-white/10 ml-2 space-y-10">
                {journey.map((item, index) => (
                  <motion.div
                    key={item.role}
                    initial={reduceMotion ? false : { opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.12 }}
                    className="relative pl-8"
                  >
                    <span
                      className={`absolute -left-[5px] top-1.5 w-[9px] h-[9px] rounded-full ring-4 ring-[#0b1220] ${
                        item.current ? "bg-cyan-400" : "bg-slate-600"
                      }`}
                    />

                    <span className="text-xs tracking-[0.15em] uppercase text-slate-500">
                      {item.period}
                    </span>

                    <h3 className="mt-3 text-lg sm:text-xl font-semibold text-white">
                      {item.role}
                    </h3>

                    <p className="mt-2 text-sm text-cyan-300">
                      {item.organisation}
                    </p>

                    <p className="mt-2 text-sm text-slate-500">
                      {item.detail}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/[0.07] via-transparent to-violet-500/[0.08]" />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-cyan-400 font-semibold">
            What's next?
          </span>

          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-tight">
            Let's build something
            <span className="block text-slate-500 mt-2">
              meaningful with AI.
            </span>
          </h2>

          <p className="mt-6 text-sm sm:text-base text-slate-400 leading-relaxed max-w-2xl mx-auto">
            I am interested in research collaborations and interdisciplinary
            conversations around medical AI, trustworthy intelligent systems
            and digital public infrastructure.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mt-9">
            <a
              href="mailto:st124434@ait.asia"
              className="px-7 py-3.5 rounded-xl bg-cyan-400 text-[#080d18] text-sm font-semibold hover:bg-cyan-300 transition-colors"
            >
              Get in touch ↗
            </a>

            <a
              href="https://www.linkedin.com/in/mishra-deepali/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-xl border border-white/15 text-sm font-medium text-white hover:bg-white/[0.06] transition-colors"
            >
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
