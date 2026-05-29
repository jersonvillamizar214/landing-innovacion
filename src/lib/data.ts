import type { LucideIcon } from "lucide-react";
import {
  Cpu,
  Radio,
  LineChart,
  BrainCircuit,
  Leaf,
  ShieldCheck,
  Globe2,
  FlaskConical,
  Zap,
  Database,
  Cloud,
  Network,
} from "lucide-react";

export type Capability = {
  icon: LucideIcon;
  title: string;
  description: string;
  highlights: string[];
};

export const capabilities: Capability[] = [
  {
    icon: Cpu,
    title: "Tecnologías de la Información",
    description:
      "Desarrollo de software a la medida, infraestructura, cloud y modernización de sistemas críticos.",
    highlights: ["Software a la medida", "Cloud-native", "DevSecOps"],
  },
  {
    icon: Radio,
    title: "Internet de las Cosas (IoT)",
    description:
      "Sensórica industrial, conectividad de campo, edge computing y plataformas de telemetría escalables.",
    highlights: ["Sensórica", "Edge computing", "Conectividad LPWAN"],
  },
  {
    icon: LineChart,
    title: "Analítica en tiempo real",
    description:
      "Pipelines de datos, dashboards en vivo y decisiones data-driven con latencia de segundos.",
    highlights: ["Streaming", "Dashboards live", "KPI ops"],
  },
  {
    icon: BrainCircuit,
    title: "Inteligencia Artificial",
    description:
      "Laboratorios propios de IA, modelos a medida, visión computacional y agentes inteligentes en producción.",
    highlights: ["LLMs", "Computer vision", "Agentes"],
  },
  {
    icon: Leaf,
    title: "Energías Renovables",
    description:
      "Integración tecnológica para proyectos sostenibles: monitoreo, optimización y eficiencia energética.",
    highlights: ["Monitoreo solar", "Eficiencia", "Sostenibilidad"],
  },
  {
    icon: ShieldCheck,
    title: "Ciberseguridad",
    description:
      "Hardening de infraestructura, cumplimiento normativo y respuesta ante incidentes con estándares globales.",
    highlights: ["ISO 27001", "Pentesting", "SOC"],
  },
];

export const aiLabs = [
  {
    icon: FlaskConical,
    title: "Lab Visión Computacional",
    description:
      "Detección, clasificación y análisis de video en tiempo real para industria y seguridad operativa.",
  },
  {
    icon: BrainCircuit,
    title: "Lab LLMs & Agentes",
    description:
      "Asistentes corporativos, RAG sobre conocimiento propio y agentes autónomos para automatización.",
  },
  {
    icon: Network,
    title: "Lab MLOps",
    description:
      "Entrenamiento, despliegue y monitoreo de modelos a escala con observabilidad continua.",
  },
];

export const partners = [
  "Siemens",
  "Schneider Electric",
  "AWS",
  "Microsoft",
  "Google Cloud",
  "NVIDIA",
  "Cisco",
  "IBM",
  "Oracle",
  "SAP",
  "MIT Initiative",
  "Fraunhofer",
];

export const certifications = [
  { name: "ISO 9001", category: "Calidad" },
  { name: "ISO 27001", category: "Seguridad" },
  { name: "ISO 14001", category: "Ambiental" },
  { name: "AWS Partner", category: "Cloud" },
  { name: "Azure Solutions", category: "Cloud" },
  { name: "Google Cloud", category: "Cloud" },
  { name: "PMI", category: "Proyectos" },
  { name: "ITIL v4", category: "Servicios" },
];

export const caseStudies = [
  {
    icon: Zap,
    title: "Red eléctrica inteligente",
    sector: "Energía",
    impact: "-23% pérdidas técnicas",
    description:
      "Plataforma IoT + analítica en tiempo real para monitoreo de subestaciones distribuidas.",
  },
  {
    icon: Database,
    title: "Mantenimiento predictivo industrial",
    sector: "Manufactura",
    impact: "+38% disponibilidad",
    description:
      "Modelos de IA sobre datos de sensores para anticipar fallos críticos en líneas de producción.",
  },
  {
    icon: Cloud,
    title: "Modernización cloud-native",
    sector: "Servicios financieros",
    impact: "-41% TCO",
    description:
      "Migración de core legacy a arquitectura distribuida con observabilidad end-to-end.",
  },
  {
    icon: Globe2,
    title: "Granja solar conectada",
    sector: "Renovables",
    impact: "+12% generación",
    description:
      "IoT + IA aplicados a optimización de seguimiento solar y predicción meteorológica local.",
  },
];

export const teamRoles = [
  { role: "Arquitectos de Software", count: 5 },
  { role: "Ingenieros IoT", count: 4 },
  { role: "Data & ML Engineers", count: 6 },
  { role: "DevSecOps", count: 3 },
  { role: "UX / Producto", count: 3 },
  { role: "PMs & Liderazgo", count: 3 },
];

export const navLinks = [
  { href: "#capacidades", label: "Capacidades" },
  { href: "#laboratorios", label: "Laboratorios IA" },
  { href: "#partners", label: "Partners" },
  { href: "#analitica", label: "Analítica en vivo" },
  { href: "#casos", label: "Casos" },
  { href: "#contacto", label: "Contacto" },
];
