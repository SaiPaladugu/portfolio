import Link from "next/link";

const writing = [
  {
    href: "/writing/model-garden",
    title:
      "Pre-Registered Quantitative Evaluation: Separating Software Defects From Economic Signal",
    date: "Dec 2026",
  },
];

const experience = [
  {
    company: "Shopify",
    role: "Machine Learning Engineer II",
    period: "May 2026 - Present",
    location: "Toronto",
    points: [
      "ML DRI for new ad-channel launches on Campaign Autopilot across Microsoft, Snapchat, and X (bidding, pacing, and cross-channel optimization).",
      "Own the budget recommendation model driving $1M+/month ($12M+ annualized) in incremental merchant GMV; shipped Shop Campaigns bidding experiments lifting merchant ad spend by 8%.",
    ],
  },
  {
    company: "Shopify",
    role: "Machine Learning Intern",
    period: "Jan 2026 - Apr 2026",
    location: "Toronto",
    points: [
      "Built the expected-value prediction model for real-time ad bidding, improving calibration and ranking metrics to drive higher incremental merchant revenue.",
      "Authored a custom Rust inference package optimizing XGBoost tree evaluation for ultra-low-latency real-time ad bidding.",
    ],
  },
  {
    company: "Valence Labs (Mila)",
    role: "Machine Learning Research Intern",
    period: "Sep 2025 - Dec 2025",
    location: "Montreal",
    points: [
      "Developed virtual cell foundation models predicting high-dimensional cellular state transitions under genetic and chemical perturbations, with PyTorch training and OOD evaluation pipelines.",
    ],
  },
  {
    company: "Recursion x NVIDIA",
    role: "Machine Learning Research Intern",
    period: "May 2025 - Aug 2025",
    location: "Toronto",
    points: [
      "Engineered batch-effect correction and domain-adaptation models separating biological signal from experimental covariate shift across large-scale cellular assay datasets.",
    ],
  },
  {
    company: "Nokia",
    role: "Machine Learning Operations Intern",
    period: "May 2024 - Apr 2025",
    location: "Ottawa",
    points: [
      "Built Nokia's internal LLM evaluation framework (blind order-randomized pairwise, rubric-criteria, and reasoning judges) benchmarking GPT-4, Claude, and Llama 3.3 70B via an internal LLM Gateway.",
    ],
  },
  {
    company: "Cisco",
    role: "Machine Learning Intern",
    period: "May 2023 - Dec 2023",
    location: "Ottawa",
    points: [
      "Engineered an MCP and Elasticsearch retrieval layer over internal engineering telemetry and built plugin/workflow tooling for Cisco's Lab as a Service (LaaS) topology orchestrator (+25% page load speed).",
    ],
  },
];

const projects = [
  {
    name: "ConvAdBench",
    links: [
      { label: "Live Demo", href: "/convad", internal: true },
      {
        label: "GitHub",
        href: "https://github.com/SaiPaladugu/convad-bench",
        internal: false,
      },
      {
        label: "Report",
        href: "https://github.com/SaiPaladugu/convad-bench/blob/main/REPORT.md",
        internal: false,
      },
    ],
    description:
      "Clean-room conversational advertising benchmark (3,216 multi-turn dialogues, 10,000 real-price Amazon ESCI SKUs, real WildChat-1M threads) and sub-50 ms ONNX/GGUF async ad sidecar (10.2 ms NO-AD p50, 48.7 ms AD p99 on RTX 3070 Ti) with finite-sample conformal risk control and a spam-proof DSIC mixed CPC/CPM auction.",
  },
  {
    name: "Model Garden",
    links: [{ label: "Writeup", href: "/writing/model-garden", internal: true }],
    description:
      "Pre-registered quantitative research and paper forward-testing platform (660+ logged experiments) enforcing locked pre-return specs, Monte Carlo permutation testing, bootstrap inference, and exchange-tape replay audits.",
  },
  {
    name: "TennisBoost",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/SaiPaladugu/TennisBoost",
        internal: false,
      },
    ],
    description:
      "Strictly chronological ATP match prediction stack across 149K+ matches combining LightGBM, XGBoost, and CatBoost with surface-specific ELO and time-decay features without lookahead leakage.",
  },
  {
    name: "Scribble",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/SaiPaladugu/UofTHacks2025",
        internal: false,
      },
      {
        label: "Demo",
        href: "https://dorahacks.io/buidl/21703/milestones",
        internal: false,
      },
    ],
    description:
      "Winner, UofTHacks 2025. Location-verified AR app using Cohere spatial ranking and zero-knowledge proofs for private geotagged access.",
  },
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-[650px] px-6 py-14 text-[15px] leading-[1.65] text-neutral-800 sm:py-20">
      {/* Header */}
      <header>
        <h1 className="text-lg font-semibold tracking-tight text-neutral-950">
          Sai Paladugu
        </h1>
        <p className="mt-3 text-neutral-700">
          Machine learning engineer at Shopify working on Campaign Autopilot:
          cross-channel ad bidding, budget recommendation, and low-latency Rust
          ML inference. Previously ML research at Valence Labs (Mila) and
          Recursion x NVIDIA.
        </p>
        <nav
          aria-label="Primary links"
          className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-neutral-600"
        >
          <Link
            href="/writing"
            className="underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-950 hover:decoration-neutral-900"
          >
            Writing
          </Link>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener"
            className="underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-950 hover:decoration-neutral-900"
          >
            Resume
          </a>
          <a
            href="https://github.com/SaiPaladugu"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-950 hover:decoration-neutral-900"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/saipaladugu"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-950 hover:decoration-neutral-900"
          >
            LinkedIn
          </a>
          <a
            href="mailto:saichandan03@gmail.com"
            className="underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-950 hover:decoration-neutral-900"
          >
            Email
          </a>
        </nav>
      </header>

      {/* Writing */}
      <section className="mt-12 border-t border-neutral-200 pt-8">
        <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-neutral-500">
          Writing
        </h2>
        <ul className="mt-4 space-y-3">
          {writing.map((item) => (
            <li
              key={item.href}
              className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
            >
              <Link
                href={item.href}
                className="font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-900"
              >
                {item.title}
              </Link>
              <span className="shrink-0 font-mono text-xs text-neutral-500">
                {item.date}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Experience */}
      <section className="mt-12 border-t border-neutral-200 pt-8">
        <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-neutral-500">
          Experience
        </h2>
        <div className="mt-5 space-y-6">
          {experience.map((job) => (
            <div key={`${job.company}-${job.period}`}>
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                <p className="text-neutral-950">
                  <span className="font-medium">{job.company}</span>
                  <span className="text-neutral-500"> · {job.role}</span>
                </p>
                <span className="shrink-0 font-mono text-xs text-neutral-500">
                  {job.period}
                </span>
              </div>
              <ul className="mt-1.5 space-y-1 text-sm leading-relaxed text-neutral-600">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="mt-12 border-t border-neutral-200 pt-8">
        <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-neutral-500">
          Projects
        </h2>
        <div className="mt-5 space-y-5">
          {projects.map((project) => (
            <div key={project.name}>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-medium text-neutral-950">
                  {project.name}
                </span>
                <span className="flex items-center gap-3 text-xs text-neutral-500">
                  {project.links.map((link) =>
                    link.internal ? (
                      <Link
                        key={link.label}
                        href={link.href}
                        className="underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-900 hover:decoration-neutral-900"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-900 hover:decoration-neutral-900"
                      >
                        {link.label}
                      </a>
                    )
                  )}
                </span>
              </div>
              <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                {project.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="mt-12 border-t border-neutral-200 pt-8">
        <h2 className="text-xs font-medium uppercase tracking-[0.14em] text-neutral-500">
          Education
        </h2>
        <div className="mt-4">
          <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between">
            <p className="font-medium text-neutral-950">Carleton University</p>
            <span className="font-mono text-xs text-neutral-500">Apr 2026</span>
          </div>
          <p className="mt-1 text-sm text-neutral-600">
            B.C.S. (Honours), Minor in Mathematics (4.0/4.0 GPA, With High
            Distinction). Undergraduate Teaching Assistant, Linear Algebra.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-14 flex flex-wrap items-center justify-between gap-2 border-t border-neutral-200 pt-6 font-mono text-xs text-neutral-500">
        <span>Toronto, ON</span>
        <a
          href="mailto:saichandan03@gmail.com"
          className="transition-colors hover:text-neutral-900"
        >
          saichandan03@gmail.com
        </a>
      </footer>
    </main>
  );
}
