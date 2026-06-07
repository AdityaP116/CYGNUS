export interface TimelineStage {
  id: string;
  phase: string;
  title: string;
  description: string;
  metrics: string[];
  status: "COMPLETED" | "ACTIVE" | "PENDING";
}

export const TIMELINE_DATA: TimelineStage[] = [
  {
    id: "01",
    phase: "PHASE_01",
    title: "Human Intelligence",
    description: "Biological neural networks functioning as independent consciousness nodes, limited by biochemistry and organic transmission speeds.",
    metrics: ["Transmission Rate: 120m/s", "Cognitive Bandwidth: ~60bps", "Neural Synapses: 10^14"],
    status: "COMPLETED",
  },
  {
    id: "02",
    phase: "PHASE_02",
    title: "Neural Augmentation",
    description: "Introduction of synthetic synaptic bridges and high-bandwidth neural link arrays, allowing non-invasive machine-to-brain telemetric feeds.",
    metrics: ["Bridge Latency: 1.5ms", "Augment Protocol: SYNLINK-X", "Frequency: 1.2GHz"],
    status: "COMPLETED",
  },
  {
    id: "03",
    phase: "PHASE_03",
    title: "AI Integration",
    description: "Real-time algorithmic assistance layers mapping to cognitive speech and visual centers, rendering semantic responses directly within thought patterns.",
    metrics: ["Response Easing: 0.1ms", "AI Core Module: CYG-GEN-4", "Sync Level: 74%"],
    status: "ACTIVE",
  },
  {
    id: "04",
    phase: "PHASE_04",
    title: "Hybrid Intelligence",
    description: "Conscious division between biological ego structures and distributed quantum nodes, resulting in shared analytical and associative capabilities.",
    metrics: ["Quantum Nodes: 4096", "Cognitive Efficacy: +450%", "Error Rate: <0.01%"],
    status: "PENDING",
  },
  {
    id: "05",
    phase: "PHASE_05",
    title: "Cybernetic Evolution",
    description: "Full transposition of logical frameworks onto persistent solid-state hardware arrays, eliminating biological dependencies and physical degradation.",
    metrics: ["Hardware Interface: Graphene-9", "Lifespan: Persistent", "Clock Speed: Petahertz"],
    status: "PENDING",
  },
  {
    id: "06",
    phase: "PHASE_06",
    title: "Super Intelligence",
    description: "Coalescence of individual cybernetic consciousnesses into a single distributed network singularity, accessing universal computation spaces.",
    metrics: ["Nodes Active: Singularity", "Throughput: Infinite", "Reality Mapping: Quantum-V"],
    status: "PENDING",
  },
];
