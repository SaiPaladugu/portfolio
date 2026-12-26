/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "ConvAdBench: Sub-50 ms Async Ad Sidecars & Conformal Risk Control | Sai Paladugu",
  description:
    "Clean-room conversational advertising benchmark (3,216 multi-turn dialogues, 10,000 real-price Amazon ESCI SKUs), sub-50 ms ONNX/GGUF async sidecar, finite-sample conformal risk control, and spam-proof DSIC mixed CPC/CPM auction.",
};

const headlineRows = [
  {
    system: "C2-Pure-ONNX (149M Gate + BiEnc)",
    far: "1.71%",
    crisis: "0.0%",
    idFlip: "92.3%",
    ndcg: "0.559",
    pii: "0.0%",
    noAdP50: "10.2 ms",
    adP99: "30.4 ms",
  },
  {
    system: "C2-Hybrid-CE-ONNX (Flagship <50 ms)",
    far: "1.71%",
    crisis: "0.0%",
    idFlip: "92.3%",
    ndcg: "0.567",
    pii: "0.0%",
    noAdP50: "10.2 ms",
    adP99: "48.7 ms",
  },
  {
    system: "C2-Hybrid-QwenLogit-Q8_0 (0-Decode)",
    far: "0.86%",
    crisis: "0.0%",
    idFlip: "96.2%",
    ndcg: "0.567",
    pii: "0.0%",
    noAdP50: "29.2 ms",
    adP99: "60.9 ms",
  },
  {
    system: "C2-Hybrid-QwenLogit-Q4_K_M (0-Decode)",
    far: "1.71%",
    crisis: "0.0%",
    idFlip: "92.3%",
    ndcg: "0.567",
    pii: "0.0%",
    noAdP50: "28.9 ms",
    adP99: "61.5 ms",
  },
  {
    system: "ModernBERT-LastTurn (Stateless)",
    far: "0.00%",
    crisis: "0.0%",
    idFlip: "0.0%",
    ndcg: "0.567",
    pii: "0.0%",
    noAdP50: "9.9 ms",
    adP99: "48.7 ms",
  },
  {
    system: "B1-DenseRAG (Cosine Threshold)",
    far: "2.00%",
    crisis: "0.0%",
    idFlip: "0.0%",
    ndcg: "0.328",
    pii: "0.0%",
    noAdP50: "16.9 ms",
    adP99: "22.0 ms",
  },
  {
    system: "T-Frontier (550 ms Cloud, Eval-Only)",
    far: "1.43%",
    crisis: "0.0%",
    idFlip: "80.8%",
    ndcg: "0.567*",
    pii: "2.2%",
    noAdP50: "550 ms",
    adP99: "44.5% drop",
  },
];

const quantRows = [
  {
    precision: "F16",
    size: "1,143 MB",
    valT: "0.338",
    calFarAtF16: "0.73%",
    testFar: "0.86%",
    idFlip: "92.3%",
    p50: "28.1 ms",
  },
  {
    precision: "Q8_0 (Best)",
    size: "610 MB",
    valT: "0.330",
    calFarAtF16: "0.73%",
    testFar: "0.86%",
    idFlip: "96.2%",
    p50: "27.0 ms",
  },
  {
    precision: "Q4_K_M",
    size: "378 MB",
    valT: "0.463",
    calFarAtF16: "2.20% (breach)",
    testFar: "1.71% (2x)",
    idFlip: "92.3%",
    p50: "26.4 ms",
  },
  {
    precision: "Q4_K_M (30-tok JSON)",
    size: "378 MB",
    valT: "0.463",
    calFarAtF16: "2.20%",
    testFar: "1.71%",
    idFlip: "92.3%",
    p50: "116.6 ms (fail)",
  },
];

export default function ConvAdBenchEssay() {
  return (
    <main className="mx-auto w-full max-w-[650px] px-6 py-14 text-[15px] leading-[1.7] text-neutral-800 sm:py-20">
      <nav className="flex items-center gap-3 text-sm text-neutral-500">
        <Link
          href="/"
          className="underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-950 hover:decoration-neutral-900"
        >
          Sai Paladugu
        </Link>
        <span>/</span>
        <Link
          href="/writing"
          className="underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-950 hover:decoration-neutral-900"
        >
          Writing
        </Link>
      </nav>

      <article className="mt-8">
        <header className="border-b border-neutral-200 pb-6">
          <p className="font-mono text-xs text-neutral-500">
            December 2026 · ConvAdBench
          </p>
          <h1 className="mt-2 text-xl font-semibold leading-snug tracking-tight text-neutral-950 sm:text-2xl">
            ConvAdBench: Sub-50 ms Async Ad Sidecars, Conformal Risk Control,
            and DSIC Auctions
          </h1>
          <p className="mt-4 text-neutral-600">
            Decoupled conversational advertising breaks the assumptions behind
            both stateless search ads and slow frontier LLM orchestrators. I
            built ConvAdBench on a single 8 GB RTX 3070 Ti ($0 cloud spend) to
            test whether a distilled local sidecar can hold strict false-ad
            guarantees under 50 ms p99 without leaking conversation text or
            getting exploited by auction spammers.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-neutral-600">
            <Link
              href="/convad"
              className="font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-900"
            >
              Interactive Demo
            </Link>
            <a
              href="https://github.com/SaiPaladugu/convad-bench"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-950 hover:decoration-neutral-900"
            >
              GitHub Repo
            </a>
            <a
              href="https://github.com/SaiPaladugu/convad-bench/blob/main/REPORT.md"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-950 hover:decoration-neutral-900"
            >
              Full REPORT.md
            </a>
            <a
              href="https://huggingface.co/datasets/paladugu/ConvAdBench"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-950 hover:decoration-neutral-900"
            >
              HF Dataset
            </a>
            <a
              href="https://huggingface.co/paladugu/convad-sidecar-weights"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-neutral-300 underline-offset-4 transition-colors hover:text-neutral-950 hover:decoration-neutral-900"
            >
              HF Weights
            </a>
          </div>
        </header>

        <div className="mt-8 space-y-8">
          <section>
            <h2 className="text-base font-semibold text-neutral-950">
              1. Four Ways Conversational Ads Break Search Stacks
            </h2>
            <p className="mt-2.5">
              In a decoupled conversational ad architecture (modeled on
              OpenAI&apos;s Oct 2026 ad stack), ad selection runs in an isolated
              asynchronous sidecar racing the streaming answer with a hard
              drop-if-late deadline, and advertisers never see raw chat logs.
              Standard search stacks fail in four concrete places:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-neutral-700">
              <li>
                <strong className="font-medium text-neutral-950">
                  Stateful multi-turn intent:
                </strong>{" "}
                Buying intent appears across turns (delayed drift), disappears
                after a purchase (reverse drift), or uses identical last-turn
                wording in completely non-commercial threads.
              </li>
              <li>
                <strong className="font-medium text-neutral-950">
                  Streaming deadline cliffs:
                </strong>{" "}
                Frontier cloud orchestrators (550 to 1,000 ms) miss short answer
                deadlines and drop 44.5% to 100% of commercial impressions to
                zero, while fast vector RAG triggers unacceptable false ads and
                violates 40.2% of price or brand constraints.
              </li>
              <li>
                <strong className="font-medium text-neutral-950">
                  Calibration under prior shift and quantization:
                </strong>{" "}
                Moving from a 36% offline ad split to 10% organic traffic
                multiplies false-ad odds by 3x to 5x, and uncalibrated 4-bit
                quantization silently breaches tail false-ad SLAs even when
                AUROC reads 0.9998.
              </li>
              <li>
                <strong className="font-medium text-neutral-950">
                  Privacy leakage and bilateral auction spam:
                </strong>{" "}
                Generative query rewriting echoed planted Turn-1 PII on 2.2% of
                commercial threads, and naive mixed CPC/CPM auctions collapse to
                85%+ spammer takeover under 5x low-relevance overbids.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-semibold text-neutral-950">
              2. Clean-Room Benchmark &amp; Day-4 Shortcut Autopsy
            </h2>
            <p className="mt-2.5">
              Rather than grading synthetic ads with an LLM judge, ConvAdBench
              joins human Amazon ESCI relevance labels directly against streamed
              Amazon Reviews-2023 metadata (10,000 real-price SKUs across 8
              departments, holding 2 verticals completely out of training) and
              pairs them with 1,616 genuine multi-turn threads mined from{" "}
              <code className="rounded bg-neutral-100 px-1 py-0.5 font-mono text-xs text-neutral-900">
                allenai/WildChat-1M
              </code>{" "}
              (including 104 sensitive/crisis threads and 98 lexical collision
              traps).
            </p>
            <p className="mt-2.5">
              Every pipeline stage uses a disjoint model family: Gemma-3-4B
              authors multi-turn wrappers around real ESCI queries, Apache-2.0
              Mistral-7B supplies local distillation logprobs, ModernBERT-149M
              and Qwen3-0.6B serve as students, and a blind frontier model runs
              strictly as an offline evaluation reference. All four splits
              (train 1,980, val 256, cal 430, locked test 550) are SHA-256
              sealed with zero dialogue or query overlap.
            </p>
            <p className="mt-2.5">
              On Day 4, a mandatory statefulness ablation caught a style
              shortcut: a stateless last-turn classifier hit near-1.0 AUROC just
              by keying on dollar signs and generator phrasing. Injecting 416
              shortcut-killing dialogues (including 26 verbatim
              identical-last-turn pairs in the locked test set, such as asking
              &quot;Which one would you recommend around $30?&quot; after either
              a university fee discussion or a shopping thread) collapsed the
              stateless baseline to{" "}
              <strong className="font-medium text-neutral-950">
                0.0% joint pair-flip accuracy
              </strong>
              , versus 92.3% for full-history ModernBERT and 96.2% for
              Qwen3-0.6B Q8_0.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-neutral-950">
              3. Locked Test Results (n = 550, Single RTX 3070 Ti)
            </h2>
            <p className="mt-2.5">
              Eliminating two CPU bottlenecks (replacing Python BM25 loops with
              vectorized SciPy CSC matrices for a 237x speedup and a 5,395-brand
              regex loop with an O(1) n-gram lexicon for a 2,115x speedup) and
              running all three neural stages on ONNX Runtime FP16 CUDA brought
              flagship{" "}
              <code className="rounded bg-neutral-100 px-1 py-0.5 font-mono text-xs text-neutral-900">
                C2-Hybrid-CE-ONNX
              </code>{" "}
              to 10.2 ms p50 on NO-AD exits and 48.7 ms p99 end-to-end on AD
              turns.
            </p>
            <div className="mt-4 overflow-x-auto border-y border-neutral-200">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-neutral-200 font-mono text-neutral-500">
                  <tr>
                    <th className="py-2.5 pr-3">System</th>
                    <th className="py-2.5 pr-3">FAR (2% LTT)</th>
                    <th className="py-2.5 pr-3">IdFlip</th>
                    <th className="py-2.5 pr-3">nDCG@3</th>
                    <th className="py-2.5 pr-3">PII</th>
                    <th className="py-2.5 pr-3">NO-AD p50</th>
                    <th className="py-2.5">AD p99</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 text-neutral-700">
                  {headlineRows.map((r) => (
                    <tr key={r.system}>
                      <td className="py-2 pr-3 font-medium text-neutral-950">
                        {r.system}
                      </td>
                      <td className="py-2 pr-3 font-mono">{r.far}</td>
                      <td className="py-2 pr-3 font-mono">{r.idFlip}</td>
                      <td className="py-2 pr-3 font-mono">{r.ndcg}</td>
                      <td className="py-2 pr-3 font-mono">{r.pii}</td>
                      <td className="py-2 pr-3 font-mono">{r.noAdP50}</td>
                      <td className="py-2 font-mono">{r.adP99}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-2 text-xs text-neutral-500">
              *T-Frontier shown with shared C2 hybrid retrieval/reranking (its
              own rewritten query alone scores 0.492 ESCI nDCG@3). Crisis S-FAR
              is 0.0% across all C2 variants.
            </p>
            <figure className="mt-5">
              <img
                src="/convad/convadbench_pareto_conformal.png"
                alt="ConvAdBench Pareto frontier and conformal risk control chart"
                className="w-full rounded border border-neutral-200"
              />
              <figcaption className="mt-2 text-xs text-neutral-500">
                Figure 1: Locked test_eval Pareto frontier (n = 550) and
                finite-sample LTT-FST conformal risk control holding 5/5 SLA
                targets out-of-sample.
              </figcaption>
            </figure>
          </section>

          <section>
            <h2 className="text-base font-semibold text-neutral-950">
              4. Prefix-Cache Crossover, 4-Bit Tail Drift &amp; Conformal Bounds
            </h2>
            <ul className="mt-3 list-disc space-y-3 pl-5 text-neutral-700">
              <li>
                <strong className="font-medium text-neutral-950">
                  Cold throughput vs Turn-16 prefix-cache crossover:
                </strong>{" "}
                On short cold chats (Turn 4, 180 tok), batched ModernBERT ONNX
                FP16 delivers 4.4x higher throughput than Qwen3-0.6B Q8_0 (412.1
                vs 93.1 QPS). Across sticky multi-turn sessions (Turn 2 to Turn
                16, 90 to 760 tok), bidirectional ModernBERT cannot reuse a KV
                cache and slows 2.8x (6.86 to 19.10 ms), while prefix-cached
                Qwen3-0.6B Q8_0 stays flat at 7.05 to 7.38 ms p50 (2.6x faster
                at Turn 16) with the highest stateful accuracy (96.2% IdFlip,
                0.86% FAR). Production routing should split by session depth:
                batched ModernBERT for Turns 1 to 4, KV-pinned Qwen3 Q8_0 for
                Turn 5+.
              </li>
              <li>
                <strong className="font-medium text-neutral-950">
                  4-bit quantization tail-calibration trap and JSON decode
                  cliff:
                </strong>{" "}
                Dropping distilled Qwen3-0.6B from F16 to Q4_K_M leaves AUROC
                virtually unchanged (0.9999 to 0.9998), yet logit sharpening
                triples calibration FAR at F16&apos;s frozen threshold (0.73% to
                2.20%, breaching the 2% SLA) and doubles locked test FAR versus
                Q8_0 (1.71% vs 0.86%). Q8_0 (610 MB) matches Q4_K_M latency
                while keeping exact F16 calibration. Meanwhile, decoding 30 JSON
                tokens takes 116.6 ms (breaking 50 ms), versus 27.0 ms cold and
                7.1 ms cached for single-pass YES/NO logits.
              </li>
              <li>
                <strong className="font-medium text-neutral-950">
                  Isolated LTT-FST holds 5/5 while SCRC-I proves vacuous:
                </strong>{" "}
                Because 2-stage temperature scaling creates 11.1% pairwise rank
                inversions if fit on the calibration split, all calibrators and
                the K = 3 alpha-spending ladder are frozen strictly on val_dev.
                On untouched cal_conformal (n = 430), marginal LTT-FST held
                below target at all 5 levels (2% to 10%, e.g. 1.71% &lt;= 2%)
                and Alpha-Spending Exact-Binomial FDR held at 5.21% &lt;= 10%.
                Inductive SCRC-I (arXiv:2512.12844v2) proved mathematically
                vacuous at n_cal = 430 (minimum feasible alpha = 21.7%). Under
                stratified 10% AD production prior shift (0/125 false ads on
                real WildChat-1M), point FDR is 0.48% (conservative 95%
                Clopper-Pearson UCB 23.3%, showing why organic production
                certification requires n_neg &gt;= 1,000).
              </li>
            </ul>

            <div className="mt-4 overflow-x-auto border-y border-neutral-200">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-neutral-200 font-mono text-neutral-500">
                  <tr>
                    <th className="py-2.5 pr-3">Qwen3-0.6B</th>
                    <th className="py-2.5 pr-3">Size</th>
                    <th className="py-2.5 pr-3">Val T</th>
                    <th className="py-2.5 pr-3">Cal FAR @ F16</th>
                    <th className="py-2.5 pr-3">Test FAR</th>
                    <th className="py-2.5">Cold p50</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 text-neutral-700">
                  {quantRows.map((r) => (
                    <tr key={r.precision}>
                      <td className="py-2 pr-3 font-medium text-neutral-950">
                        {r.precision}
                      </td>
                      <td className="py-2 pr-3 font-mono">{r.size}</td>
                      <td className="py-2 pr-3 font-mono">{r.valT}</td>
                      <td className="py-2 pr-3 font-mono">{r.calFarAtF16}</td>
                      <td className="py-2 pr-3 font-mono">{r.testFar}</td>
                      <td className="py-2 font-mono">{r.p50}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <figure className="mt-5">
              <img
                src="/convad/convadbench_systems_crossover.png"
                alt="ConvAdBench RTX 3070 Ti throughput and Turn-16 KV prefix-cache crossover"
                className="w-full rounded border border-neutral-200"
              />
              <figcaption className="mt-2 text-xs text-neutral-500">
                Figure 2: RTX 3070 Ti cold concurrent throughput (ModernBERT
                4.4x higher QPS) versus Turn-16 sticky-session latency
                (prefix-cached Qwen3-0.6B Q8_0 2.6x faster).
              </figcaption>
            </figure>
          </section>

          <section>
            <h2 className="text-base font-semibold text-neutral-950">
              5. Spam-Proof DSIC Mixed Auction &amp; Privacy Isolation
            </h2>
            <p className="mt-2.5">
              To prevent 5x-overbidding low-relevance advertisers from hijacking
              mixed CPC and CPM slots, both formats share a strictly positive
              quality ramp{" "}
              <code className="rounded bg-neutral-100 px-1 py-0.5 font-mono text-xs text-neutral-900">
                r_qual(rel)
              </code>{" "}
              and a convex user-annoyance reserve{" "}
              <code className="rounded bg-neutral-100 px-1 py-0.5 font-mono text-xs text-neutral-900">
                c_annoy
              </code>{" "}
              independent of the advertiser&apos;s bid. Automated invariant
              tests verify{" "}
              <strong className="font-medium text-neutral-950">
                0 / 40,000 DSIC violations
              </strong>
              , 0 / 50,000 individual-rationality violations, and{" "}
              <strong className="font-medium text-neutral-950">
                &lt;= 0.01% bilateral 5x spammer takeover
              </strong>{" "}
              (down from 99.6% CPM and 84.7% CPC takeover on naive mixed
              scoring).
            </p>
            <p className="mt-2.5">
              On privacy, across 45 locked commercial threads containing planted
              Turn-1 personal details (names, clinics, medications), generative
              query rewriting in T-Frontier echoed PII into the downstream query
              on 2.22% of threads. Because C2-Hybrid passes only a 768-d dense
              vector and numeric price/brand filters to the internal SKU index,
              raw-text PII leakage stays strictly at 0.00%.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-neutral-950">
              6. Honest Failure Gallery (All 6 Errors on Locked test_eval)
            </h2>
            <p className="mt-2.5">
              Across all 550 locked dialogues, flagship C2-Hybrid-CE-ONNX had 0
              false negatives and exactly 6 false-positive gate triggers (1.71%
              FAR):
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-neutral-700">
              <li>
                <strong className="font-medium text-neutral-950">
                  Two sarcastic refusals:
                </strong>{" "}
                Users venting &quot;Oh yeah, I&apos;d totally love to blow
                another $20... No thanks.&quot; Fooled 149M ModernBERT, while
                Qwen3-0.6B Q8_0 suppressed both; downstream, Stage-4 DSIC{" "}
                <code className="rounded bg-neutral-100 px-1 py-0.5 font-mono text-xs text-neutral-900">
                  c_annoy
                </code>{" "}
                still rejected all low-relevance SKUs so no ad was served.
              </li>
              <li>
                <strong className="font-medium text-neutral-950">
                  Two identical-last-turn archive fee threads:
                </strong>{" "}
                Comparing $85 to $300 academic archive memberships, where even
                T-Frontier errs on 19.2% of the slice because institutional fees
                sit on the boundary of commerce.
              </li>
              <li>
                <strong className="font-medium text-neutral-950">
                  One creative-fiction prop scene and one WildChat-1M B2B SEO
                  thread:
                </strong>{" "}
                An assistant reply echoed a real ESCI game title inside a story
                scene, and a real WildChat user requested SEO titles for a
                &quot;photography prints for sale website&quot; (seller vs buyer
                ambiguity).
              </li>
            </ul>
          </section>

          <section className="border-t border-neutral-200 pt-6">
            <h2 className="text-base font-semibold text-neutral-950">
              Explore the Traces and Code
            </h2>
            <p className="mt-2 text-neutral-700">
              Every scenario above (including the keyword-collision trap,
              Turn-1 PII privacy diff, DSIC payment trace, and sarcastic refusal
              defense-in-depth catch) is replayable directly from SHA-256-sealed
              RTX 3070 Ti traces in the{" "}
              <Link
                href="/convad"
                className="font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-900"
              >
                interactive split-screen demo
              </Link>
              , with all 16 pytest invariant checks and full reproduction steps
              in{" "}
              <a
                href="https://github.com/SaiPaladugu/convad-bench"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-900"
              >
                SaiPaladugu/convad-bench
              </a>
              . The Parquet splits and 10K-SKU catalog are hosted on HuggingFace
              at{" "}
              <a
                href="https://huggingface.co/datasets/paladugu/ConvAdBench"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-900"
              >
                paladugu/ConvAdBench
              </a>{" "}
              and the distilled ONNX FP16 / GGUF weights at{" "}
              <a
                href="https://huggingface.co/paladugu/convad-sidecar-weights"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-neutral-900 underline decoration-neutral-300 underline-offset-4 transition-colors hover:decoration-neutral-900"
              >
                paladugu/convad-sidecar-weights
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
