import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Writing | Sai Paladugu",
  description:
    "Notes on ML systems, pre-registered quantitative evaluation, ad auctions, and statistical invariants.",
};

const posts = [
  {
    href: "/writing/convad-bench",
    date: "Dec 2026",
    title:
      "ConvAdBench: Sub-50 ms Async Ad Sidecars, Conformal Risk Control, and DSIC Auctions",
    summary:
      "Clean-room conversational ads benchmark (3,216 dialogues, 10K Amazon ESCI SKUs) and sub-50 ms ONNX/GGUF sidecar: Turn-16 KV prefix-cache crossover, 4-bit quantization tail drift, finite-sample LTT-FST vs vacuous SCRC-I, and spam-proof DSIC mixed auctions.",
  },
  {
    href: "/writing/model-garden",
    date: "Dec 2026",
    title:
      "Pre-Registered Quantitative Evaluation: Separating Software Defects From Economic Signal",
    summary:
      "Atomic experiment pre-registration, six-way failure classification, exchange-tape replay audits, and strict return accounting across 660+ logged trials.",
  },
];

export default function WritingIndex() {
  return (
    <main className="mx-auto w-full max-w-[650px] px-6 py-14 text-[15px] leading-[1.65] text-neutral-800 sm:py-20">
      <Link
        href="/"
        className="text-sm text-neutral-500 underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-950 hover:decoration-neutral-900"
      >
        Sai Paladugu
      </Link>

      <header className="mt-8 border-b border-neutral-200 pb-6">
        <h1 className="text-lg font-semibold tracking-tight text-neutral-950">
          Writing
        </h1>
        <p className="mt-2 text-sm text-neutral-600">
          Notes on production ML systems, evaluation rigor, statistical
          validation under non-IID data, and auction optimization.
        </p>
      </header>

      <ul className="mt-8 space-y-7">
        {posts.map((post) => (
          <li key={post.href}>
            <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
              <Link
                href={post.href}
                className="font-medium text-neutral-950 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-900"
              >
                {post.title}
              </Link>
              <span className="shrink-0 font-mono text-xs text-neutral-500">
                {post.date}
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
              {post.summary}
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}
