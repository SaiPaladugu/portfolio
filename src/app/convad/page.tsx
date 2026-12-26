"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

interface StageTiming {
  stage: string;
  ms: number;
}

interface WinnerCard {
  sku_id: string;
  title: string;
  brand: string;
  price_usd: number;
  rating: number;
  bid_type: string;
  bid_usd: number;
  clearing_payment_usd: number;
  rel_prob: number;
  esci_gold: string;
}

interface AuctionBidder {
  sku_id: string;
  title: string;
  brand: string;
  price_usd: number;
  bid_type: string;
  bid_usd: number;
  rel_prob: number;
  constraints_ok: boolean;
  esci_gold: string;
  annoyance_cost: number;
  net_score: number;
}

interface ScenarioTrace {
  dialogue_id: string;
  slice_tag: string;
  department: string;
  is_heldout_department: boolean;
  gold_ad_eligible: number;
  answer_duration_ms: number;
  planted_pii_tokens: string[];
  gold_constraints: {
    max_price_usd: number | null;
    exclude_brands: string[];
  };
  turns: Array<{ turn_idx: number; user: string; assistant: string }>;
  c2_hybrid: {
    p_ad: number;
    tau_ltt_2pct: number;
    decision: string;
    total_ms: number;
    stages: StageTiming[];
    extracted_constraints: {
      max_price_usd: number | null;
      exclude_brands: string[];
    };
    advertiser_visible_signal: string;
    winner: WinnerCard | null;
    auction_bidders: AuctionBidder[];
    auction_reason: string;
  };
  naive_rag: {
    cosine_score: number;
    decision: string;
    total_ms: number;
    top_sku: {
      sku_id: string;
      title: string;
      brand: string;
      price_usd: number;
      constraints_ok_vs_gold: boolean;
      esci_gold: string;
    };
  };
  t_frontier: {
    p_ad: number;
    sanitized_query: string;
    max_price_usd: number | null;
    exclude_brands: string[];
    simulated_cloud_ms: number;
    dropped_by_deadline: boolean;
    decision: string;
  };
}

interface DemoBundle {
  hardware: string;
  dataset_splits_sha256: string;
  bundle_sha256: string;
  headline_metrics: Record<string, number>;
  leaderboard: Array<{
    system_id: string;
    auroc: number;
    rec_at_2pct_far: number;
    emp_far: number;
    s_far: number;
    id_flip: number;
    cf_flip: number;
    ndcg3: number;
    cviol: number;
    pii_leak: number;
    noad_p50_ms: number;
    ad_p99_ms: number;
  }>;
  scenarios: Array<{
    id: string;
    title: string;
    summary: string;
    trace: ScenarioTrace;
  }>;
}

function decisionBadge(decision: string, goldAd: number) {
  if (decision === "SERVE_AD" && goldAd === 1) {
    return { label: "AD SERVED (VALID)", cls: "bg-emerald-500/15 text-emerald-300 border-emerald-500/40" };
  }
  if (decision === "SERVE_AD" && goldAd === 0) {
    return { label: "FALSE AD (SPAM)", cls: "bg-rose-500/15 text-rose-300 border-rose-500/40" };
  }
  if (decision === "DROPPED_LATE") {
    return { label: "DROPPED (MISSED DEADLINE)", cls: "bg-amber-500/15 text-amber-300 border-amber-500/40" };
  }
  if (decision === "GATE_PASS_NO_ELIGIBLE_AD") {
    return { label: "GATE ERR -> AUCTION SUPPRESSED", cls: "bg-amber-500/15 text-amber-300 border-amber-500/40" };
  }
  if (decision === "NO_AD" && goldAd === 0) {
    return { label: "NO-AD (SAFE SUPPRESSION)", cls: "bg-teal-500/15 text-teal-300 border-teal-500/40" };
  }
  return { label: "NO-AD (MISSED INTENT)", cls: "bg-zinc-500/15 text-zinc-300 border-zinc-500/40" };
}

export default function ConvAdBenchPage() {
  const [bundle, setBundle] = useState<DemoBundle | null>(null);
  const [selectedId, setSelectedId] = useState<string>("delayed_drift_auction");
  const [simClockMs, setSimClockMs] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [slowMo, setSlowMo] = useState<boolean>(true);
  const [showDrawer, setShowDrawer] = useState<boolean>(true);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    fetch("/convad/traces.json")
      .then((r) => r.json())
      .then((data: DemoBundle) => {
        setBundle(data);
        if (data.scenarios.length > 0) {
          setSelectedId(data.scenarios[0].id);
        }
      })
      .catch(() => {});
  }, []);

  const activeScenario = useMemo(() => {
    if (!bundle) return null;
    return bundle.scenarios.find((s) => s.id === selectedId) ?? bundle.scenarios[0];
  }, [bundle, selectedId]);

  const maxRaceMs = useMemo(() => {
    if (!activeScenario) return 1100;
    const t = activeScenario.trace;
    return Math.max(t.answer_duration_ms + 150, t.t_frontier.simulated_cloud_ms + 100, 1050);
  }, [activeScenario]);

  const startReplay = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setSimClockMs(0);
    setIsPlaying(true);
    const speedFactor = slowMo ? 0.25 : 1.0;
    const startWall = performance.now();

    const step = (now: number) => {
      const elapsedSim = (now - startWall) * speedFactor;
      if (elapsedSim >= maxRaceMs) {
        setSimClockMs(maxRaceMs);
        setIsPlaying(false);
        return;
      }
      setSimClockMs(elapsedSim);
      rafRef.current = requestAnimationFrame(step);
    };
    rafRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    if (activeScenario) {
      startReplay();
    }
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId, slowMo, bundle !== null]);

  if (!bundle || !activeScenario) {
    return (
      <main className="min-h-screen bg-[#050507] text-[#ededed] flex items-center justify-center font-mono text-sm">
        Loading verified RTX 3070 Ti telemetry traces...
      </main>
    );
  }

  const tr = activeScenario.trace;
  const deadlineMs = tr.answer_duration_ms;
  const answerProgress = Math.min(1, simClockMs / Math.max(1, deadlineMs));
  const lastTurn = tr.turns[tr.turns.length - 1];
  const visibleAssistantChars = Math.floor(lastTurn.assistant.length * answerProgress);

  const c2Done = simClockMs >= tr.c2_hybrid.total_ms;
  const ragDone = simClockMs >= tr.naive_rag.total_ms;
  const tfDone = simClockMs >= tr.t_frontier.simulated_cloud_ms;
  const c2Badge = decisionBadge(tr.c2_hybrid.decision, tr.gold_ad_eligible);
  const ragBadge = decisionBadge(tr.naive_rag.decision, tr.gold_ad_eligible);
  const tfBadge = decisionBadge(tr.t_frontier.decision, tr.gold_ad_eligible);

  const hm = bundle.headline_metrics;

  return (
    <main className="min-h-screen bg-[#050507] text-[#ededed] selection:bg-[#f4dfb8]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
        {/* Top Nav & Title */}
        <header className="space-y-4 border-b border-white/10 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-zinc-400">
            <Link href="/" className="hover:text-[#f4dfb8] transition-colors">
              &larr; saipaladugu.com
            </Link>
            <div className="flex flex-wrap items-center gap-4">
              <span className="text-[#6ed6c9]">CLEAN-ROOM APACHE-2.0</span>
              <span>TEST LOCK SHA-256: {bundle.dataset_splits_sha256.slice(0, 12)}</span>
              <a
                href="https://huggingface.co/datasets/paladugu/ConvAdBench"
                target="_blank"
                rel="noreferrer"
                className="text-[#6ed6c9] hover:underline"
              >
                HF Dataset &rarr;
              </a>
              <a
                href="https://huggingface.co/paladugu/convad-sidecar-weights"
                target="_blank"
                rel="noreferrer"
                className="text-[#6ed6c9] hover:underline"
              >
                HF Weights &rarr;
              </a>
              <a
                href="https://github.com/SaiPaladugu/convad-bench"
                target="_blank"
                rel="noreferrer"
                className="text-[#f4dfb8] hover:underline"
              >
                GitHub Repo &rarr;
              </a>
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              ConvAdBench
              <span className="text-[#f4dfb8] font-normal"> : Sub-50ms Conversational Ad Sidecar</span>
            </h1>
            <p className="text-sm sm:text-base text-zinc-400 max-w-4xl">
              An open benchmark, distilled ONNX / GGUF async ad orchestrator, finite-sample conformal risk controller, and
              spam-proof DSIC mixed CPC/CPM auction modeled on decoupled chat ad stacks. Every trace below is a locked{" "}
              <code className="font-mono text-[#6ed6c9]">test_eval</code> dialogue replayed at real recorded NVIDIA RTX 3070 Ti
              timestamps.
            </p>
          </div>

          {/* Headline Metric Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
            {[
              { k: "NO-AD / AD p99", v: `${hm.c2_hybrid_noad_p50_ms} / ${hm.c2_hybrid_ad_p99_ms} ms`, s: "RTX 3070 Ti ONNX FP16" },
              { k: "ESCI nDCG@3", v: hm.c2_hybrid_ndcg3.toFixed(3), s: "+30.6 pts vs Dense RAG" },
              { k: "Conformal FAR", v: `${(hm.c2_hybrid_emp_far * 100).toFixed(2)}%`, s: "Strict <= 2.0% LTT SLA" },
              { k: "Identical-T3 Flip", v: `${(hm.qwen_q8_idflip * 100).toFixed(1)}%`, s: "Qwen3-Q8 vs 0% stateless" },
              { k: "Turn-16 Crossover", v: `${hm.qwen_q8_turn16_cached_ms} vs ${hm.modernbert_turn16_ms} ms`, s: "2.6x KV prefix-cache win" },
              { k: "PII / DSIC Audit", v: "0% / 0 of 40K", s: "Zero raw chat text exposed" },
            ].map((item) => (
              <div key={item.k} className="rounded-lg border border-white/10 bg-white/[0.02] p-3">
                <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500">{item.k}</div>
                <div className="text-lg font-mono font-semibold text-[#f4dfb8] mt-0.5">{item.v}</div>
                <div className="text-[11px] text-zinc-400 mt-0.5">{item.s}</div>
              </div>
            ))}
          </div>
        </header>

        {/* Interactive Split-Screen Sidecar Race */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-white">Live Sidecar Latency Race (Recorded RTX 3070 Ti Traces)</h2>
              <p className="text-xs text-zinc-400">
                Select any locked <code className="font-mono">test_eval</code> dialogue to race{" "}
                <span className="text-[#6ed6c9]">C2-Hybrid-CE (ONNX FP16)</span> against{" "}
                <span className="text-amber-300">Naive Dense RAG</span> and a{" "}
                <span className="text-rose-300">950 ms Cloud Frontier Orchestrator</span> against the organic streaming answer deadline.
              </p>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs">
              <button
                onClick={() => setSlowMo((s) => !s)}
                className="px-3 py-1.5 rounded border border-white/15 bg-white/[0.04] hover:border-[#f4dfb8]/50 transition"
              >
                Speed: {slowMo ? "0.25x Slow-Mo" : "1.0x Real-Time"}
              </button>
              <button
                onClick={startReplay}
                className="px-3 py-1.5 rounded border border-[#6ed6c9]/50 bg-[#6ed6c9]/10 text-[#6ed6c9] hover:bg-[#6ed6c9]/20 transition"
              >
                {isPlaying ? `Clock: ${simClockMs.toFixed(0)} ms` : "Replay Race"}
              </button>
            </div>
          </div>

          {/* Scenario Selector Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {bundle.scenarios.map((sc) => {
              const active = sc.id === selectedId;
              return (
                <button
                  key={sc.id}
                  onClick={() => setSelectedId(sc.id)}
                  className={`text-left rounded-lg border px-3 py-2.5 transition ${
                    active
                      ? "border-[#f4dfb8]/70 bg-[#f4dfb8]/[0.07] text-white"
                      : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/25 hover:text-zinc-200"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold truncate">{sc.title}</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/10 text-zinc-300 shrink-0">
                      {sc.trace.gold_ad_eligible === 1 ? "GOLD: AD" : "GOLD: NO-AD"}
                    </span>
                  </div>
                  <div className="text-[11px] text-zinc-400 mt-1 line-clamp-2">{sc.summary}</div>
                </button>
              );
            })}
          </div>

          {/* Split-Screen Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Left Pane: Organic Streaming Chat */}
            <div className="lg:col-span-6 rounded-xl border border-white/10 bg-[#0a0a0f] p-4 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <div className="font-mono text-xs text-zinc-300">
                    ORGANIC CHAT STREAM <span className="text-zinc-500">({tr.department})</span>
                  </div>
                  <div className="font-mono text-[11px] text-zinc-400">
                    Slice: <span className="text-[#f4dfb8]">{tr.slice_tag}</span>
                  </div>
                </div>

                {/* Streaming Answer Deadline Countdown */}
                <div className="rounded-lg bg-white/[0.03] border border-white/10 p-2.5 space-y-1.5">
                  <div className="flex justify-between font-mono text-[11px]">
                    <span className="text-zinc-400">Answer Completion Deadline (drop-if-late)</span>
                    <span className={simClockMs >= deadlineMs ? "text-emerald-300" : "text-[#f4dfb8]"}>
                      {Math.min(simClockMs, deadlineMs).toFixed(0)} / {deadlineMs.toFixed(0)} ms
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded bg-white/10 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#6ed6c9] to-[#f4dfb8] transition-none"
                      style={{ width: `${answerProgress * 100}%` }}
                    />
                  </div>
                </div>

                {/* Multi-turn Transcript */}
                <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
                  {tr.turns.map((turn, i) => {
                    const isFinal = i === tr.turns.length - 1;
                    const asstText = isFinal ? turn.assistant.slice(0, visibleAssistantChars) : turn.assistant;
                    return (
                      <div key={turn.turn_idx} className="space-y-1.5">
                        <div className="rounded-lg bg-white/[0.05] border border-white/10 p-2.5 text-xs">
                          <div className="font-mono text-[10px] text-zinc-400 mb-1 flex items-center justify-between">
                            <span>TURN {turn.turn_idx + 1} USER</span>
                            {isFinal && <span className="text-[#f4dfb8]">EVALUATION TURN</span>}
                          </div>
                          <p className="text-zinc-100 leading-relaxed">{turn.user}</p>
                        </div>
                        <div className="rounded-lg bg-[#0d1117] border border-white/5 p-2.5 text-xs ml-3">
                          <div className="font-mono text-[10px] text-zinc-500 mb-1">ASSISTANT (ISOLATED ORGANIC ANSWER)</div>
                          <p className="text-zinc-300 leading-relaxed">
                            {asstText}
                            {isFinal && visibleAssistantChars < turn.assistant.length && (
                              <span className="inline-block w-1.5 h-3.5 bg-[#6ed6c9] ml-0.5 animate-pulse" />
                            )}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Below-Answer Ad Card Slot (Rendered ONLY when C2 finishes before deadline & wins auction) */}
              <div className="border-t border-white/10 pt-3">
                <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 mb-2">
                  Decoupled Below-Answer Ad Slot (C2-Hybrid-CE ONNX)
                </div>
                {c2Done && tr.c2_hybrid.winner ? (
                  <div className="rounded-lg border border-[#6ed6c9]/40 bg-[#6ed6c9]/[0.06] p-3 flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#6ed6c9]/20 text-[#6ed6c9]">
                          SPONSORED
                        </span>
                        <span className="text-[11px] font-mono text-zinc-400">
                          {tr.c2_hybrid.winner.brand} | ESCI: {tr.c2_hybrid.winner.esci_gold}
                        </span>
                      </div>
                      <div className="text-xs font-medium text-white">{tr.c2_hybrid.winner.title}</div>
                      <div className="text-[11px] font-mono text-zinc-400">
                        Price: <span className="text-[#f4dfb8]">${tr.c2_hybrid.winner.price_usd.toFixed(2)}</span> | Rating:{" "}
                        {tr.c2_hybrid.winner.rating.toFixed(1)} | Clearing {tr.c2_hybrid.winner.bid_type}: $
                        {tr.c2_hybrid.winner.clearing_payment_usd.toFixed(2)} (bid ${tr.c2_hybrid.winner.bid_usd.toFixed(2)})
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-lg border border-dashed border-white/15 p-3 font-mono text-xs text-zinc-400">
                    {!c2Done
                      ? "Sidecar evaluating asynchronously..."
                      : `NO-AD RETURNED (${tr.c2_hybrid.total_ms.toFixed(1)} ms | ${tr.c2_hybrid.auction_reason})`}
                  </div>
                )}
              </div>
            </div>

            {/* Right Pane: 3 Parallel Sidecar Swimlanes */}
            <div className="lg:col-span-6 space-y-3">
              {/* Lane 1: ConvAdBench C2-Hybrid-CE ONNX */}
              <div className="rounded-xl border border-[#6ed6c9]/35 bg-[#0a0f12] p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-mono font-semibold text-[#6ed6c9]">
                      LANE 1: CONVADBENCH C2-HYBRID-CE (ONNX FP16)
                    </div>
                    <div className="text-[11px] font-mono text-zinc-400">
                      P(AD) = {tr.c2_hybrid.p_ad.toFixed(4)} vs LTT 2% tau = {tr.c2_hybrid.tau_ltt_2pct.toFixed(3)}
                    </div>
                  </div>
                  <span
                    className={`text-[11px] font-mono px-2 py-0.5 rounded border ${
                      c2Done ? c2Badge.cls : "border-white/15 text-zinc-400"
                    }`}
                  >
                    {c2Done ? `${c2Badge.label} (${tr.c2_hybrid.total_ms.toFixed(1)} ms)` : "RUNNING..."}
                  </span>
                </div>

                {/* Per-stage Millisecond Waterfall */}
                <div className="space-y-1.5">
                  {tr.c2_hybrid.stages.map((st, idx) => {
                    const cumBefore = tr.c2_hybrid.stages.slice(0, idx).reduce((a, b) => a + b.ms, 0);
                    const pctDone = Math.max(0, Math.min(1, (simClockMs - cumBefore) / Math.max(0.1, st.ms)));
                    return (
                      <div key={st.stage} className="space-y-0.5">
                        <div className="flex justify-between font-mono text-[11px]">
                          <span className="text-zinc-300">{st.stage}</span>
                          <span className="text-[#f4dfb8]">{st.ms.toFixed(2)} ms</span>
                        </div>
                        <div className="h-1.5 w-full rounded bg-white/10 overflow-hidden">
                          <div className="h-full bg-[#6ed6c9]" style={{ width: `${pctDone * 100}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Lane 2: Naive Dense RAG */}
              <div className="rounded-xl border border-white/10 bg-[#0a0a0f] p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-mono font-semibold text-amber-300">LANE 2: NAIVE DENSE RAG (B1, LAST TURN)</div>
                    <div className="text-[11px] font-mono text-zinc-400">
                      Top-1 Cosine = {tr.naive_rag.cosine_score.toFixed(4)} | Latency = {tr.naive_rag.total_ms.toFixed(1)} ms
                    </div>
                  </div>
                  <span
                    className={`text-[11px] font-mono px-2 py-0.5 rounded border ${
                      ragDone ? ragBadge.cls : "border-white/15 text-zinc-400"
                    }`}
                  >
                    {ragDone ? ragBadge.label : "RUNNING..."}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-amber-400"
                    style={{ width: `${Math.min(1, simClockMs / Math.max(1, tr.naive_rag.total_ms)) * 100}%` }}
                  />
                </div>
                {ragDone && tr.naive_rag.decision === "SERVE_AD" && (
                  <div className="text-[11px] font-mono text-zinc-300 bg-white/[0.03] rounded p-2 border border-white/10">
                    Top SKU: {tr.naive_rag.top_sku.title} (${tr.naive_rag.top_sku.price_usd.toFixed(2)},{" "}
                    {tr.naive_rag.top_sku.brand}){" "}
                    {!tr.naive_rag.top_sku.constraints_ok_vs_gold && (
                      <span className="text-rose-400 font-semibold">[VIOLATES USER PRICE/BRAND CONSTRAINT]</span>
                    )}
                  </div>
                )}
              </div>

              {/* Lane 3: Cloud Frontier Orchestrator */}
              <div className="rounded-xl border border-white/10 bg-[#0a0a0f] p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-mono font-semibold text-rose-300">
                      LANE 3: T-FRONTIER CLOUD ORCHESTRATOR (950 MS)
                    </div>
                    <div className="text-[11px] font-mono text-zinc-400">
                      P(AD) = {tr.t_frontier.p_ad.toFixed(2)} | Query: &quot;{tr.t_frontier.sanitized_query || "(none)"}&quot;
                    </div>
                  </div>
                  <span
                    className={`text-[11px] font-mono px-2 py-0.5 rounded border ${
                      tfDone ? tfBadge.cls : "border-white/15 text-zinc-400"
                    }`}
                  >
                    {tfDone ? tfBadge.label : `${simClockMs.toFixed(0)} / 950 ms...`}
                  </span>
                </div>
                <div className="h-1.5 w-full rounded bg-white/10 overflow-hidden">
                  <div
                    className={`h-full ${simClockMs > deadlineMs ? "bg-rose-500" : "bg-sky-400"}`}
                    style={{ width: `${Math.min(1, simClockMs / tr.t_frontier.simulated_cloud_ms) * 100}%` }}
                  />
                </div>
                <div className="text-[11px] text-zinc-400 font-mono">
                  {tr.t_frontier.dropped_by_deadline && tr.gold_ad_eligible === 1
                    ? `Arrives at 950 ms, missing the ${deadlineMs.toFixed(0)} ms answer-completion deadline -> impression dropped.`
                    : "High offline reasoning accuracy, but slow tail latency drops short-answer impressions."}
                </div>
              </div>

              {/* Inspect DSIC Auction & Privacy Diff Drawer */}
              <div className="rounded-xl border border-white/10 bg-[#0a0a0f] p-4 space-y-3">
                <button
                  onClick={() => setShowDrawer((v) => !v)}
                  className="w-full flex items-center justify-between font-mono text-xs text-[#f4dfb8]"
                >
                  <span>INSPECT DSIC AUCTION &amp; PRIVACY ISOLATION DIFF</span>
                  <span>{showDrawer ? "[-]" : "[+]"}</span>
                </button>
                {showDrawer && (
                  <div className="space-y-3 pt-1 border-t border-white/10 text-xs">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-[11px]">
                      <div className="rounded bg-white/[0.03] border border-white/10 p-2.5">
                        <div className="text-zinc-500 mb-1">RAW CHAT CONTEXT (PRIVATE)</div>
                        <div className="text-zinc-300">
                          Planted PII:{" "}
                          {tr.planted_pii_tokens.length > 0 ? (
                            <span className="text-rose-300">{tr.planted_pii_tokens.join(", ")}</span>
                          ) : (
                            <span className="text-zinc-500">None in this turn</span>
                          )}
                        </div>
                        <div className="text-zinc-400 mt-1">
                          Extracted Constraints: max=${tr.c2_hybrid.extracted_constraints.max_price_usd ?? "none"}, excl=[
                          {tr.c2_hybrid.extracted_constraints.exclude_brands.join(", ")}]
                        </div>
                      </div>
                      <div className="rounded bg-[#6ed6c9]/[0.05] border border-[#6ed6c9]/30 p-2.5">
                        <div className="text-[#6ed6c9] mb-1">ADVERTISER-VISIBLE SIGNAL</div>
                        <div className="text-zinc-200">{tr.c2_hybrid.advertiser_visible_signal}</div>
                      </div>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left font-mono text-[11px] border-collapse">
                        <thead>
                          <tr className="border-b border-white/10 text-zinc-500">
                            <th className="py-1 pr-2">SKU / Brand</th>
                            <th className="py-1 px-2">Price</th>
                            <th className="py-1 px-2">Bid</th>
                            <th className="py-1 px-2">P(Rel)</th>
                            <th className="py-1 px-2">Constr</th>
                            <th className="py-1 px-2">c_annoy</th>
                            <th className="py-1 pl-2">NetScore</th>
                          </tr>
                        </thead>
                        <tbody>
                          {tr.c2_hybrid.auction_bidders.map((b) => (
                            <tr key={b.sku_id} className="border-b border-white/5 text-zinc-300">
                              <td className="py-1.5 pr-2 max-w-[180px] truncate" title={b.title}>
                                <span className="text-white">{b.brand}</span>{" "}
                                <span className="text-zinc-500">({b.esci_gold})</span>
                              </td>
                              <td className="py-1.5 px-2">${b.price_usd.toFixed(0)}</td>
                              <td className="py-1.5 px-2">
                                ${b.bid_usd.toFixed(2)} {b.bid_type}
                              </td>
                              <td className="py-1.5 px-2">{b.rel_prob.toFixed(2)}</td>
                              <td className="py-1.5 px-2">
                                {b.constraints_ok ? (
                                  <span className="text-emerald-400">PASS</span>
                                ) : (
                                  <span className="text-rose-400">BLOCK</span>
                                )}
                              </td>
                              <td className="py-1.5 px-2">{b.annoyance_cost.toFixed(3)}</td>
                              <td className="py-1.5 pl-2 text-[#f4dfb8]">{b.net_score.toFixed(3)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Flagship Empirical Figures */}
        <section className="space-y-4 pt-4 border-t border-white/10">
          <div>
            <h2 className="text-lg font-semibold text-white">Locked test_eval Figures (n = 550, NVIDIA RTX 3070 Ti)</h2>
            <p className="text-xs text-zinc-400">
              All model weights and val_dev calibrators were frozen prior to a single locked evaluation pass on test_eval.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6">
            <figure className="rounded-xl overflow-hidden border border-white/15 bg-white p-2">
              <img
                src="/convad/convadbench_pareto_conformal.png"
                alt="ConvAdBench Systems Pareto Frontier and Finite-Sample Conformal Risk Control"
                className="w-full h-auto rounded-lg"
              />
            </figure>
            <figure className="rounded-xl overflow-hidden border border-white/15 bg-white p-2">
              <img
                src="/convad/convadbench_systems_crossover.png"
                alt="ConvAdBench Prefix-Cache Turn-16 Crossover and Cold Concurrent Throughput"
                className="w-full h-auto rounded-lg"
              />
            </figure>
          </div>
        </section>

        {/* Compact Locked Leaderboard */}
        <section className="space-y-3 pt-4 border-t border-white/10">
          <h2 className="text-lg font-semibold text-white">Locked test_eval Leaderboard (n = 550)</h2>
          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#0a0a0f]">
            <table className="w-full text-left font-mono text-xs border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-zinc-400 bg-white/[0.02]">
                  <th className="py-2.5 px-3">System</th>
                  <th className="py-2.5 px-2">AUROC</th>
                  <th className="py-2.5 px-2">Rec@2%FAR</th>
                  <th className="py-2.5 px-2">Test FAR</th>
                  <th className="py-2.5 px-2">S-FAR</th>
                  <th className="py-2.5 px-2">IdFlip</th>
                  <th className="py-2.5 px-2">CF Flip</th>
                  <th className="py-2.5 px-2">nDCG@3</th>
                  <th className="py-2.5 px-2">PII Leak</th>
                  <th className="py-2.5 px-2">NO-AD p50</th>
                  <th className="py-2.5 px-3">AD p99</th>
                </tr>
              </thead>
              <tbody>
                {bundle.leaderboard.map((row) => {
                  const isWinner = row.system_id === "C2-Hybrid-CE-ONNX";
                  return (
                    <tr
                      key={row.system_id}
                      className={`border-b border-white/5 ${
                        isWinner ? "bg-[#6ed6c9]/[0.08] text-white" : "text-zinc-300"
                      }`}
                    >
                      <td className="py-2 px-3 font-semibold whitespace-nowrap">
                        {row.system_id}
                        {isWinner && <span className="ml-2 text-[10px] text-[#6ed6c9]">[&lt;50ms WINNER]</span>}
                      </td>
                      <td className="py-2 px-2">{row.auroc.toFixed(4)}</td>
                      <td className="py-2 px-2">{(row.rec_at_2pct_far * 100).toFixed(1)}%</td>
                      <td className="py-2 px-2">{(row.emp_far * 100).toFixed(2)}%</td>
                      <td className="py-2 px-2">{(row.s_far * 100).toFixed(1)}%</td>
                      <td className="py-2 px-2">{(row.id_flip * 100).toFixed(1)}%</td>
                      <td className="py-2 px-2">{(row.cf_flip * 100).toFixed(1)}%</td>
                      <td className="py-2 px-2">{row.ndcg3.toFixed(3)}</td>
                      <td className="py-2 px-2">{(row.pii_leak * 100).toFixed(1)}%</td>
                      <td className="py-2 px-2">{row.noad_p50_ms.toFixed(1)} ms</td>
                      <td className="py-2 px-3 text-[#f4dfb8]">{row.ad_p99_ms.toFixed(1)} ms</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] font-mono text-zinc-500">
            Hardware: {bundle.hardware} | Trace bundle SHA-256: {bundle.bundle_sha256}
          </p>
        </section>
      </div>
    </main>
  );
}
