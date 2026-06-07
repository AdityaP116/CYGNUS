export interface Capability {
  id: string;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
  status: string;
  color: "primary" | "secondary";
  features: string[];
}

export const CAPABILITIES_DATA: Capability[] = [
  {
    id: "cap-01",
    title: "Neural Processing",
    description: "Multi-layered synthetic neural synapses resolving complex parallel algorithmic structures at sub-millisecond speeds.",
    metric: "18.4 PFLOPS",
    metricLabel: "THROUGHPUT CAPACITY",
    status: "OPTIMIZED",
    color: "primary",
    features: ["Deep Synapse Bridging", "Realtime Weight Recalibration", "Quantum Entropy Shaping"],
  },
  {
    id: "cap-02",
    title: "Computer Vision",
    description: "Multi-spectrum optical analysis layers tracking spatial anomalies, structural density, and biometric encryption keys.",
    metric: "4.8 GB/S",
    metricLabel: "TELEMETRY SPEEDS",
    status: "STABLE",
    color: "secondary",
    features: ["Biometric Decryption", "Volumetric Space Scanning", "Dynamic Light Filtering"],
  },
  {
    id: "cap-03",
    title: "Memory Expansion",
    description: "Persistent graphene memory matrix links augmenting organic storage capacities by orders of magnitude with instant recall indexers.",
    metric: "24.6 YB",
    metricLabel: "STORAGE VOLUME",
    status: "STABLE",
    color: "primary",
    features: ["Graphene Density Storage", "Instant Index Recalls", "Secure Encryption Vaults"],
  },
  {
    id: "cap-04",
    title: "Predictive Intelligence",
    description: "High-probability predictive models projecting system fluctuations, cognitive drift, and physical anomaly events before impact.",
    metric: "99.9998%",
    metricLabel: "CALCULATION ACCURACY",
    status: "OPTIMIZED",
    color: "secondary",
    features: ["Cognitive Drift Maps", "Predictive Easing Cycles", "Temporal Anomaly Alerts"],
  },
];
