import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ConvAdBench - Sub-50ms Conversational Ad Sidecar & Conformal Risk Control",
  description:
    "Clean-room conversational advertising benchmark (10K real-price Amazon ESCI SKUs, 3,216 dialogues), <50ms RTX 3070 Ti ONNX sidecar, finite-sample LTT risk control, and spam-proof DSIC mixed CPC/CPM auction.",
  openGraph: {
    title: "ConvAdBench: Sub-50ms Conversational Ad Sidecar & Benchmark",
    description:
      "10.2 ms NO-AD / 48.7 ms AD p99 on an RTX 3070 Ti, 0.0% PII leakage, 5/5 out-of-sample conformal LTT safety, and 0/40,000 DSIC auction violations.",
    url: "/convad",
    siteName: "Sai Paladugu",
    type: "website",
    images: [
      {
        url: "/convad/convadbench_pareto_conformal.png",
        width: 1360,
        height: 540,
        alt: "ConvAdBench Systems Pareto Frontier and Finite-Sample Conformal Risk Control",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ConvAdBench: Sub-50ms Conversational Ad Sidecar & Benchmark",
    description:
      "10.2 ms NO-AD / 48.7 ms AD p99 on RTX 3070 Ti, 0% PII leak, INT4 tail-calibration audit, and prefix-cache Turn-16 crossover.",
    images: ["/convad/convadbench_pareto_conformal.png"],
  },
};

export default function ConvAdLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
