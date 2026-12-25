import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pre-Registered Quantitative Evaluation | Sai Paladugu",
  description:
    "How Model Garden separates software defects from economic signal across 660+ pre-registered quantitative experiments using locked specs, exchange-tape audits, and strict accounting invariants.",
};

const failureStates = [
  {
    code: "SOFTWARE_FAILURE",
    meaning: "Environment, serialization, filesystem, or runtime bug.",
    action: "Log information exposure and fix implementation without altering the hypothesis.",
  },
  {
    code: "SOURCE_GAP",
    meaning: "Required inputs are missing, stale, or inconsistent across vintages.",
    action: "Resolve data provenance before running signed return tests.",
  },
  {
    code: "MEASUREMENT_INVALID",
    meaning: "Code finished, but clocks, units, fills, or accounting rules are broken.",
    action: "Withdraw affected claims and specify a deterministic correction.",
  },
  {
    code: "ECONOMIC_REJECT",
    meaning: "Valid measurement fails the pre-registered economic or statistical bar.",
    action: "Preserve the failure permanently. Zero parameter rescue.",
  },
  {
    code: "INCONCLUSIVE",
    meaning: "Valid measurement lacks statistical precision or regime breadth.",
    action: "State the exact additional evidence required to change a decision.",
  },
  {
    code: "RESEARCH_QUALIFIED",
    meaning: "Valid measurement clears all pre-registered research and OOS gates.",
    action: "Proceed to separate paper-execution and operational qualification.",
  },
];

export default function ModelGardenEssay() {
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
            December 2026 · Model Garden
          </p>
          <h1 className="mt-2 text-xl font-semibold leading-snug tracking-tight text-neutral-950 sm:text-2xl">
            Pre-Registered Quantitative Evaluation: Separating Software Defects
            From Economic Signal
          </h1>
          <p className="mt-4 text-neutral-600">
            Most personal quantitative trading projects fail for boring reasons:
            multiple-testing drift disguised as iteration, bar-level fill
            assumptions that dissolve on real exchange tape, and sloppy return
            accounting that mistakes average log spreads for cash P&amp;L. Model
            Garden is the research harness and paper forward-testing platform I
            built to make those failure modes structurally hard to commit across
            660+ logged experiments.
          </p>
        </header>

        <div className="mt-8 space-y-8">
          <section>
            <h2 className="text-base font-semibold text-neutral-950">
              1. Why Standard Backtest Loops Lie
            </h2>
            <p className="mt-2.5">
              When a researcher runs a backtest, notices an edge case, patches
              the code, tweaks a threshold, and re-runs on the same historical
              sample, two unrelated things get tangled together: engineering
              correctness and statistical evidence. Failed variants rarely get
              recorded with the same fidelity as survivors, so a final Sharpe
              ratio quietly hides dozens of discarded design choices.
            </p>
            <p className="mt-2.5">
              In financial time series, sample sizes are small, observations are
              serially correlated and non-IID, and realistic execution costs
              wipe out marginal signals. Treating an experiment ID as an
              independent trial guarantees overfitting.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-neutral-950">
              2. Return-Blind Stage 0 and Atomic Pre-Registration
            </h2>
            <p className="mt-2.5">
              Every research lane in Model Garden passes through two structural
              gates before signed returns are computed:
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-neutral-700">
              <li>
                <strong className="font-medium text-neutral-950">
                  Stage 0 physical-footprint gate (return-blind):
                </strong>{" "}
                Prove a measurable exogenous mechanism exists first (clock-time
                volume spike, auction imbalance, scheduled rebalance flow, or
                forced-seller calendar) without looking at directional returns.
              </li>
              <li>
                <strong className="font-medium text-neutral-950">
                  Atomic ID reservation and locked specs:
                </strong>{" "}
                Experiment IDs are reserved atomically in a SQLite research
                graph (
                <code className="rounded bg-neutral-100 px-1 py-0.5 font-mono text-xs text-neutral-900">
                  BEGIN IMMEDIATE
                </code>
                ) so parallel runs never collide. Hypothesis, tradable universe,
                clock alignment, cost model, parameter grid, and rejection
                thresholds are committed before outcome evaluation.
              </li>
              <li>
                <strong className="font-medium text-neutral-950">
                  Family-level evidence ledger:
                </strong>{" "}
                An experiment ID is an address, not a fresh unit of statistical
                evidence. Every variant in a strategy family increments that
                family&apos;s search ledger so multiple-testing exposure stays
                explicit.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-base font-semibold text-neutral-950">
              3. Six-Way Failure Taxonomy
            </h2>
            <p className="mt-2.5">
              A crashed script is not negative evidence of an economic edge, and
              a measurement bug cannot be rescued by keeping a lucky backtest.
              Every run terminates in exactly one state:
            </p>
            <div className="mt-4 overflow-x-auto border-y border-neutral-200">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-neutral-200 font-mono text-neutral-500">
                  <tr>
                    <th className="py-2.5 pr-4">State</th>
                    <th className="py-2.5 pr-4">Evidence</th>
                    <th className="py-2.5">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 text-neutral-700">
                  {failureStates.map((row) => (
                    <tr key={row.code}>
                      <td className="py-2.5 pr-4 font-mono text-neutral-950">
                        {row.code}
                      </td>
                      <td className="py-2.5 pr-4">{row.meaning}</td>
                      <td className="py-2.5">{row.action}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3.5">
              Under the prospective engineering-repair clause, an implementation
              defect can be fixed under the same experiment ID only if the exact
              information exposed by the failed run (source counts, sample
              selection, labels, or signed outcomes) is logged upfront. Once
              signed outcomes have been seen, any deterministic repair is
              labeled a corrected exposed diagnostic rather than fresh
              confirmation.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-neutral-950">
              4. Auditing Bar Backtests Against Exchange Tape
            </h2>
            <p className="mt-2.5">
              One concrete failure this caught was a bar-level dropped-event
              artifact in a macro release breakout study. The historical bar
              runner skipped events where the first breakout bar touched both
              ends of the pre-release range (798 skipped events versus 4,340
              traded). That looks harmless in OHLC bars until you replay those
              exact windows on Databento exchange tick tape: 419 of 529 replayed
              skipped events resolved as immediate stop-outs, cutting modelled
              annual P&amp;L by roughly a third and revealing severe latency
              slippage (median 24 ticks at 5 ms delay and 68 ticks at 50 ms
              without an exchange-held stop bracket).
            </p>
            <p className="mt-2.5">
              Rather than filtering out noisy releases post hoc, the evidence
              register withdrew the earlier overstated figures and postponed the
              book. Catching an invalid backtest before capital touches it is
              higher-value engineering than adding another feature.
            </p>
          </section>

          <section>
            <h2 className="text-base font-semibold text-neutral-950">
              5. Accounting Contract, OOS Lockboxes, and Non-Parametric Tests
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-neutral-700">
              <li>
                <strong className="font-medium text-neutral-950">
                  Simple returns before weighting:
                </strong>{" "}
                Log returns remain valid model features, but portfolio P&amp;L
                converts constituent log returns via{" "}
                <code className="rounded bg-neutral-100 px-1 py-0.5 font-mono text-xs text-neutral-900">
                  expm1
                </code>{" "}
                before applying weights and tracks cash, borrow, commissions,
                dividends, FX, and financing exactly once.
              </li>
              <li>
                <strong className="font-medium text-neutral-950">
                  Post-publication and multi-regime gating:
                </strong>{" "}
                For paper-derived ideas, out-of-sample testing must start
                strictly after{" "}
                <code className="rounded bg-neutral-100 px-1 py-0.5 font-mono text-xs text-neutral-900">
                  max(paper_post_date, sample_end)
                </code>{" "}
                across at least three macro or rate regimes. Pre-lockbox review
                bundles physically exclude 2023-2026 lockbox metrics so
                reviewers cannot overfit to holdout numbers.
              </li>
              <li>
                <strong className="font-medium text-neutral-950">
                  Permutation and bootstrap inference:
                </strong>{" "}
                Monte Carlo permutation testing (MCPT) and block bootstrap
                confidence intervals sit beside an explicit passive index hurdle,
                rejecting strategies whose Sharpe fails parameter-stability or
                in-sample sign checks.
              </li>
            </ul>
          </section>

          <section className="border-t border-neutral-200 pt-6">
            <h2 className="text-base font-semibold text-neutral-950">
              Takeaway for Production ML Systems
            </h2>
            <p className="mt-2 text-neutral-700">
              The same evaluation bugs recur in ad auctions, delayed conversion
              modeling, and LLM routing benchmarks: label leakage, unlogged
              retries, surrogate metrics diverging from net economics, and test
              sets polluted by threshold iteration. Encoding pre-registration,
              failure separation, and deterministic accounting directly in the
              runner turns rigor from a habit into an invariant.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
