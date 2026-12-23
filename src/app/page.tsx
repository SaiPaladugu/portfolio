"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { SilkAurora } from "@/components/ui/silk-aurora";
import {
  ArrowUpRight,
  Award,
  ChevronDown,
  FileDown,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";

// --- Content ---

const experiences = [
  {
    title: "Machine Learning Engineer II",
    company: "Shopify",
    location: "Toronto, ON",
    period: "May 2026 – Present",
    bullets: [
      "Own Shopify Campaign Autopilot's cross-channel ML budget allocation model dynamically distributing merchant ad spend across Meta, Shop, and Microsoft, unlocking $1M+/month in incremental merchant GMV",
      "Served as ML DRI launching Microsoft Advertising into Shopify Campaign Autopilot, architecting end-to-end bidding, pacing, and cross-channel optimization pipelines",
      "Developing in-house ML models to optimize Shop Campaigns bidding, delivery, and ROAS, driving millions in annualized incremental GMV across merchant cohorts",
    ],
  },
  {
    title: "Machine Learning Intern",
    company: "Shopify",
    location: "Toronto, ON",
    period: "Jan 2026 – Apr 2026",
    bullets: [
      "Architected an end-to-end real-time ad auction conversion-value prediction pipeline (XGBoost, dbt, Airflow), generating a projected $5M in annualized incremental revenue",
      "Engineered an online Multi-Armed Bandit (Thompson Sampling) framework for ad creative selection, mitigating cold-start exploration bottlenecks and boosting aggregate click-through rate by 25%",
    ],
  },
  {
    title: "Machine Learning Research Intern",
    company: "Valence Labs (Mila)",
    location: "Montreal, QC",
    period: "Sep 2025 – Dec 2025",
    bullets: [
      "Designed uncertainty-guided active learning pipelines for sparse-data regimes, optimizing sample selection efficiency and saving $40K in data acquisition costs",
      "Engineered generative geometric deep learning models (GNNs) over 3D graph-structured data with multi-objective optimization, satisfying 94% of complex structural constraints",
    ],
  },
  {
    title: "Machine Learning Research Intern",
    company: "Recursion × NVIDIA",
    location: "Toronto, ON",
    period: "May 2025 – Aug 2025",
    bullets: [
      "Trained multi-modal foundation models fusing computer vision and high-dimensional tabular data; applied post-training quantization to transformer layers to increase inference throughput by 4×",
      "Implemented domain adaptation and robust feature normalization to handle cross-dataset distribution shift, improving out-of-distribution accuracy by 12%",
    ],
  },
  {
    title: "Machine Learning Operations Intern",
    company: "Nokia",
    location: "Ottawa, ON",
    period: "May 2024 – Apr 2025",
    bullets: [
      "Engineered an MCP microservice standardizing retrieval from internal training-data stores, cutting data preparation latency by 60% for domain-specific LLM training",
      "Built Dockerized, Kubernetes-orchestrated pipelines to ingest, validate, and register 100+ Hugging Face LLMs into Nokia's MLflow-based model registry",
    ],
  },
  {
    title: "Machine Learning Intern",
    company: "Cisco",
    location: "Ottawa, ON",
    period: "May 2023 – Dec 2023",
    bullets: [
      "Built a retrieval API combining ChromaDB and an internal LLM for natural-language-to-Elasticsearch query generation, adopted by 10+ Cisco engineering teams",
      "Designed and maintained Apache Airflow ETL pipelines ingesting and transforming 5TB+ of internal API and cloud data into a centralized Snowflake warehouse",
    ],
  },
];

const projects = [
  {
    title: "Red Panda",
    tech: "Next.js, TypeScript, Neon Auth, Search Ranking, Landed-Cost Engine",
    description:
      "Live cross-border e-commerce search, product-ranking, and multi-agent landed-cost comparison copilot with active users, real-time FX/duty modeling, and price-snapshot tracking",
    live: "https://red-panda-wine.vercel.app",
    award: "Live Product · Active Users",
  },
  {
    title: "Model Garden & Forward Platform",
    tech: "Python, IBKR API, MCPT, Bootstrap Inference, ib_async",
    description:
      "Pre-registered quantitative research workspace (660+ experiments) and durable multi-strategy IBKR forward-testing system using Monte Carlo permutation testing and bootstrap inference, targeting S&P 500 outperformance at half the drawdown",
    live: "https://modelgarden.vercel.app",
    award: "Live Quant Platform",
  },
  {
    title: "Bayesian Commerce Engine",
    tech: "Python, Pydantic v2, DuckDB, Scikit-learn, GBDT, Bayesian Inference",
    description:
      "Contract-driven 6-stage resumable DAG for e-commerce demand forecasting and unit-economics optimization featuring cross-platform signal fusion, GBDT scoring, fad-decay detection, and a DuckDB persistence ledger",
  },
  {
    title: "Scribble – Anonymous AR Graffiti",
    tech: "Augmented Reality, zk-Proofs, Cohere, React, Next.js",
    description:
      "Location-verified AR app using Cohere for personalized spatial content ranking and zk-proofs for private geotagged access",
    github: "https://github.com/SaiPaladugu/UofTHacks2025",
    live: "https://dorahacks.io/buidl/21703/milestones",
    award: "Winner – UofTHacks 2025",
  },
  {
    title: "TennisBoost",
    tech: "Python, LightGBM, XGBoost, CatBoost, Optuna, Scikit-learn",
    description:
      "Automated market-inefficiency prediction system for ATP tennis odds using a stacking ensemble with custom time-decay and ELO rating features",
    github: "https://github.com/SaiPaladugu/TennisBoost",
  },
  {
    title: "MLBets",
    tech: "Python, statsmodels, XGBoost, Poisson Regression, SQL",
    description:
      "Statistical ML pipeline combining Poisson regression and gradient boosting to identify mispriced MLB pitcher strikeout props",
  },
  {
    title: "Topcheese Analytics",
    tech: "Python, Next.js, TypeScript, Riot API, Cohort Benchmarking",
    description:
      "Resumable Riot API telemetry ingestion pipeline, live Diamond-tier statistical benchmark cohort engine, and interactive coaching dashboard",
    github: "https://github.com/SaiPaladugu/topcheese",
    live: "https://topcheese044.vercel.app",
  },
  {
    title: "2048 Deep Q-Learning Agent",
    tech: "Python, PyTorch, Reinforcement Learning, DQN, MCTS",
    description:
      "PyTorch Deep Q-Learning agent with experience replay and target networks benchmarked directly against Monte Carlo Tree Search",
    github: "https://github.com/SaiPaladugu/2048_DeepQ",
  },
  {
    title: "Wildfire Cause Classification",
    tech: "Python, Scikit-learn, Climate Data, Next.js",
    description:
      "End-to-end climate and fire-event ML classification study distinguishing human-caused versus natural wildfires with an interactive web explorer",
    github: "https://github.com/SaiPaladugu/wildfires",
    live: "https://wildfires-rho.vercel.app",
  },
  {
    title: "GeoguessrAI",
    tech: "Python, Computer Vision, PyTorch, Geolocation",
    description:
      "Computer vision geolocation system predicting global coordinates directly from street-level imagery",
    github: "https://github.com/SaiPaladugu/GeoguessrAI",
  },
  {
    title: "GeoClone",
    tech: "Angular, TypeScript, Google Maps & Street View API",
    description:
      "Free hosted alternative to GeoGuessr averaging 50+ monthly active players",
    github: "https://github.com/SaiPaladugu/geoclone",
    live: "https://geoclone.vercel.app/",
  },
  {
    title: "Brain Tumor Detection",
    tech: "YOLOv8, Computer Vision, Medical AI, PyTorch",
    description:
      "Real-time object detection pipeline trained with YOLOv8 for automated brain tumor localization on MRI scans",
    github: "https://github.com/SaiPaladugu/tumor-detection",
  },
];

const skillGroups = [
  {
    title: "Languages",
    skills: ["Python", "SQL", "C++", "TypeScript", "R", "Java", "Bash"],
  },
  {
    title: "ML & Modeling",
    skills: [
      "PyTorch",
      "TensorFlow",
      "XGBoost",
      "LightGBM",
      "Scikit-learn",
      "Hugging Face",
      "Online Bandits (Thompson Sampling)",
      "Quantization",
      "Transformers",
      "GNNs",
      "Pandas",
      "NumPy",
    ],
  },
  {
    title: "MLOps & Data Pipelines",
    skills: [
      "Airflow",
      "dbt",
      "Docker",
      "Kubernetes",
      "MLflow",
      "Snowflake",
      "DuckDB",
      "Kafka",
      "Terraform",
      "Argo Workflows",
      "LangChain",
    ],
  },
  {
    title: "Cloud, APIs & Stores",
    skills: [
      "AWS (SageMaker, EKS, S3, EC2)",
      "FastAPI",
      "Next.js",
      "Elasticsearch",
      "ChromaDB",
      "Pinecone",
      "PostgreSQL",
    ],
  },
];

const honours = [
  "With High Distinction",
  "Lester Bowles Pearson Scholarship",
  "Harry S. Southam Scholarship",
  "Dale L. Sheehan Award",
];

const socials = [
  { href: "https://github.com/SaiPaladugu", label: "GitHub", icon: Github },
  { href: "https://linkedin.com/in/saipaladugu", label: "LinkedIn", icon: Linkedin },
  { href: "mailto:saichandan03@gmail.com", label: "Email", icon: Mail },
];

// --- Motion ---

const fadeIn = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

function Reveal({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeIn}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// --- Building blocks ---

function Section({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="border-t border-white/10">
      <div className="mx-auto w-full max-w-[1240px] px-6 py-24 md:px-10 md:py-28">
        <Reveal className="mb-14 flex items-baseline gap-4">
          <span className="font-mono text-xs text-white/40">{index}</span>
          <h2 className="text-xs font-medium uppercase tracking-[0.24em] text-white/60">
            {title}
          </h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

function Bullet({ children }: { children: ReactNode }) {
  return (
    <li className="relative pl-5 text-[15px] leading-relaxed text-white/75">
      <span
        aria-hidden="true"
        className="absolute left-0 top-[0.7em] h-px w-2.5 bg-white/30"
      />
      {children}
    </li>
  );
}

function EntryRow({
  meta,
  children,
}: {
  meta: ReactNode;
  children: ReactNode;
}) {
  return (
    <Reveal className="grid gap-3 py-10 first:pt-0 last:pb-0 md:grid-cols-[240px_1fr] md:gap-10">
      <div className="font-mono text-xs leading-6 text-white/50">{meta}</div>
      <div>{children}</div>
    </Reveal>
  );
}

// --- Navbar ---

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#experience", label: "Experience" },
    { href: "#projects", label: "Projects" },
    { href: "#education", label: "Education" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#050507]/70 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between px-6 py-4 md:px-10">
        <a
          href="#home"
          className="font-mono text-sm font-semibold tracking-[0.2em] text-white"
        >
          SP
        </a>
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white/60 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-1">
          {socials.map(({ href, label, icon: Icon }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              {...(href.startsWith("http")
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
              className="p-2 text-white/50 transition-colors hover:text-white"
            >
              <Icon className="h-[18px] w-[18px]" />
            </a>
          ))}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener"
            className="ml-2 rounded-full border border-white/20 px-4 py-1.5 text-sm font-medium text-white/80 transition-colors hover:border-white/40 hover:text-white"
          >
            Resume
          </a>
        </div>
      </div>
    </motion.nav>
  );
}

// --- Page ---

export default function Home() {
  const heroRef = useRef<HTMLElement | null>(null);
  // Dim the aurora as the hero scrolls away so text sections sit on a much
  // darker backdrop; scrolling back to the top restores full vibrancy.
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const backdropDim = useTransform(scrollYProgress, [0, 1], [0, 0.55]);

  return (
    <main className="relative text-white">
      {/* Persistent aurora backdrop — fixed to the viewport, content scrolls over it */}
      <SilkAurora
        aria-hidden="true"
        globalPointer
        className="fixed inset-0 -z-10"
      />
      <motion.div
        aria-hidden="true"
        style={{ opacity: backdropDim }}
        className="pointer-events-none fixed inset-0 -z-10 bg-black"
      />

      <Navbar />

      {/* Hero */}
      <header
        id="home"
        ref={heroRef}
        className="relative flex min-h-svh w-full items-center"
        style={{ containerType: "inline-size" }}
      >
        <div className="mx-auto w-full max-w-[1240px] px-6 py-20 md:px-10 md:py-28">
          <div className="max-w-[760px]">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05, duration: 0.7, ease: "easeOut" }}
              className="mb-5 text-xs font-medium uppercase tracking-[0.24em] text-white/60"
            >
              Machine Learning Engineer II · Shopify
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.7, ease: "easeOut" }}
              className="max-w-[820px] text-[13cqi] font-semibold leading-[0.86] tracking-normal text-white md:text-[8cqi] lg:text-[6.4cqi]"
            >
              Sai Paladugu
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
              className="mt-7 max-w-[640px] text-base leading-relaxed text-white/68 md:text-xl"
            >
              Building production ML for Shopify Campaign Autopilot —
              cross-channel budget allocation, real-time ad auctions, and online
              bandits. Previously ML Research at Valence Labs (Mila) and
              Recursion × NVIDIA.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.7, ease: "easeOut" }}
              className="mt-10 flex flex-wrap gap-3"
            >
              <a
                href="https://github.com/SaiPaladugu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-neutral-950 transition-colors hover:bg-white/85"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href="https://linkedin.com/in/saipaladugu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white/50 hover:bg-white/10"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <a
                href="mailto:saichandan03@gmail.com"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white/50 hover:bg-white/10"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-white transition-colors hover:border-white/50 hover:bg-white/10"
              >
                <FileDown className="h-4 w-4" />
                Resume
              </a>
            </motion.div>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <a
            href="#experience"
            aria-label="Scroll to experience"
            className="text-white/40 transition-colors hover:text-white"
          >
            <ChevronDown className="h-5 w-5 animate-bounce" />
          </a>
        </motion.div>
      </header>

      {/* Experience */}
      <Section id="experience" index="01" title="Experience">
        <div className="divide-y divide-white/10">
          {experiences.map((exp) => (
            <EntryRow
              key={`${exp.company}-${exp.period}`}
              meta={
                <>
                  <p>{exp.period}</p>
                  <p>{exp.location}</p>
                </>
              }
            >
              <h3 className="text-lg font-semibold text-white">{exp.title}</h3>
              <p className="mt-0.5 text-sm text-white/60">{exp.company}</p>
              <ul className="mt-4 space-y-2.5">
                {exp.bullets.map((bullet) => (
                  <Bullet key={bullet}>{bullet}</Bullet>
                ))}
              </ul>
            </EntryRow>
          ))}
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" index="02" title="Projects">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={stagger}
          className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
        >
          {projects.map((project) => (
            <motion.article
              key={project.title}
              variants={fadeIn}
              className="group flex flex-col rounded-xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.06]"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-base font-semibold leading-snug text-white transition-colors group-hover:text-[#f4dfb8]">
                  {project.title}
                </h3>
                <div className="flex shrink-0 items-center gap-1">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} on GitHub`}
                      className="p-1 text-white/50 transition-colors hover:text-white"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} — live`}
                      className="p-1 text-white/50 transition-colors hover:text-white"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
              {project.award && (
                <span className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-[#f4dfb8]/25 bg-[#f4dfb8]/10 px-3 py-1 text-xs font-medium text-[#f4dfb8]">
                  <Award className="h-3 w-3" />
                  {project.award}
                </span>
              )}
              <p className="mt-3 font-mono text-[11px] leading-relaxed text-white/45">
                {project.tech}
              </p>
              <p className="mt-2 flex-grow text-sm leading-relaxed text-white/70">
                {project.description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </Section>

      {/* Education */}
      <Section id="education" index="03" title="Education">
        <div className="divide-y divide-white/10">
          <EntryRow meta={<p>Graduated April 2026</p>}>
            <h3 className="text-lg font-semibold text-white">
              Carleton University
            </h3>
            <p className="mt-0.5 text-sm text-white/60">
              Bachelor of Computer Science (Honours), Minor in Mathematics
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-full border border-[#f4dfb8]/25 bg-[#f4dfb8]/10 px-3 py-1 text-xs font-medium text-[#f4dfb8]">
                GPA 4.0 / 4.0
              </span>
              {honours.map((honour) => (
                <span
                  key={honour}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1 text-xs text-white/70"
                >
                  <Award className="h-3 w-3 text-white/50" />
                  {honour}
                </span>
              ))}
            </div>
          </EntryRow>
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills" index="04" title="Skills">
        <div className="divide-y divide-white/10">
          {skillGroups.map((group) => (
            <Reveal
              key={group.title}
              className="grid gap-3 py-8 first:pt-0 last:pb-0 md:grid-cols-[240px_1fr] md:gap-10"
            >
              <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-white/60 md:pt-1.5">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/70"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Volunteering */}
      <Section id="volunteering" index="05" title="Volunteering">
        <EntryRow meta={<p>Jan – Apr 2023</p>}>
          <h3 className="text-lg font-semibold text-white">Mentor</h3>
          <p className="mt-0.5 text-sm text-white/60">Technovation Girls</p>
          <ul className="mt-4 space-y-2.5">
            <Bullet>
              Mentored a team that became global semifinalists, fostering skills
              in innovation and teamwork
            </Bullet>
            <Bullet>
              Guided young women in developing entrepreneurial skills and
              technological solutions for real-world problems
            </Bullet>
          </ul>
        </EntryRow>
      </Section>

      {/* Contact / Footer */}
      <footer id="contact" className="border-t border-white/10">
        <div className="mx-auto w-full max-w-[1240px] px-6 py-24 md:px-10 md:py-28">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-white/60">
              Contact
            </p>
            <h2 className="mt-6 max-w-[640px] text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl">
              Let&apos;s connect.
            </h2>
            <p className="mt-5 max-w-[480px] text-base leading-relaxed text-white/70">
              Always open to discussing new opportunities, interesting projects,
              and collaborations.
            </p>
            <a
              href="mailto:saichandan03@gmail.com"
              className="mt-8 inline-flex items-center gap-2 text-lg text-white underline decoration-white/30 underline-offset-8 transition-colors hover:text-[#f4dfb8] hover:decoration-[#f4dfb8]/50"
            >
              saichandan03@gmail.com
              <ArrowUpRight className="h-5 w-5" />
            </a>
          </Reveal>
          <div className="mt-20 flex flex-col justify-between gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center">
            <p className="font-mono text-xs text-white/40">
              © {new Date().getFullYear()} Sai Paladugu · Toronto, ON
            </p>
            <div className="flex items-center gap-1">
              {socials.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="p-2 text-white/50 transition-colors hover:text-white"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
