import type { LucideIcon } from "lucide-react";
import {
  Cpu,
  Radio,
  LineChart,
  BrainCircuit,
  Sun,
  ShieldCheck,
  Workflow,
  Gauge,
  Users,
  Eye,
  Layers,
  TrendingDown,
  Clock,
  BadgeCheck,
  Leaf,
} from "lucide-react";

/* ---------------- Navegación ---------------- */
export const navLinks = [
  { href: "#nosotros", label: "Quiénes somos" },
  { href: "#diferencia", label: "Qué nos diferencia" },
  { href: "#servicios", label: "Servicios" },
  { href: "#casos", label: "Casos de éxito" },
  { href: "#proyectos", label: "Proyectos" },
  { href: "#testimonios", label: "Testimonios" },
];

/* ---------------- Quiénes somos (stats) ---------------- */
export const aboutStats = [
  { value: "+20", label: "Profesionales certificados" },
  { value: "5", label: "Líneas tecnológicas" },
  { value: "24/7", label: "Operación monitoreada" },
  { value: "100%", label: "Proyectos con métrica de impacto" },
];

/* ---------------- Qué nos diferencia ---------------- */
export type Differentiator = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const differentiators: Differentiator[] = [
  {
    icon: Eye,
    title: "Transparencia total en datos",
    description:
      "No vendemos humo: cada proyecto se entrega con tableros abiertos y métricas auditables. Ves el dato real, no una presentación.",
  },
  {
    icon: Layers,
    title: "Tecnología + energía en un solo equipo",
    description:
      "Pocos integran software, IoT, IA y energía solar bajo el mismo techo. Nosotros conectamos esos mundos sin intermediarios.",
  },
  {
    icon: Gauge,
    title: "Resultados medibles, no entregables sueltos",
    description:
      "Cada intervención arranca con una línea base y cierra con un número: ahorro, disponibilidad, generación. Si no mejora, no terminó.",
  },
  {
    icon: Workflow,
    title: "Acompañamiento de punta a punta",
    description:
      "Del diagnóstico a la operación. No desaparecemos tras la entrega: medimos, ajustamos y sostenemos en el tiempo.",
  },
];

/* ---------------- Servicios ---------------- */
export type Service = {
  icon: LucideIcon;
  title: string;
  description: string;
  bullets: string[];
  featured?: boolean;
};

export const services: Service[] = [
  {
    icon: Sun,
    title: "Energía solar",
    description:
      "Diseño, instalación y monitoreo de paneles solares para empresas e industria. Energía limpia con retorno medible.",
    bullets: [
      "Estudio de viabilidad y ahorro proyectado",
      "Instalación llave en mano",
      "Monitoreo de generación en tiempo real",
    ],
    featured: true,
  },
  {
    icon: Cpu,
    title: "Desarrollo de software",
    description:
      "Software a la medida, modernización de sistemas y arquitecturas cloud para operaciones críticas.",
    bullets: ["Aplicaciones a medida", "Cloud-native", "Integraciones y APIs"],
  },
  {
    icon: Radio,
    title: "Internet de las Cosas (IoT)",
    description:
      "Sensórica de campo, conectividad y telemetría para ver tu operación en vivo.",
    bullets: ["Sensores industriales", "Edge computing", "Telemetría escalable"],
  },
  {
    icon: LineChart,
    title: "Analítica en tiempo real",
    description:
      "Convertimos tus datos en decisiones: tableros vivos con latencia de segundos.",
    bullets: ["Pipelines de datos", "Tableros en vivo", "Alertas accionables"],
  },
  {
    icon: BrainCircuit,
    title: "Inteligencia Artificial",
    description:
      "Modelos a medida, visión computacional y agentes en producción, no prototipos.",
    bullets: ["Visión computacional", "Modelos predictivos", "Agentes / RAG"],
  },
  {
    icon: ShieldCheck,
    title: "Ciberseguridad",
    description:
      "Protección de infraestructura y cumplimiento con estándares internacionales.",
    bullets: ["Hardening", "Cumplimiento ISO", "Respuesta a incidentes"],
  },
];

/* ---------------- Casos de éxito (problema / solución / cómo) ---------------- */
export type CaseStudy = {
  sector: string;
  title: string;
  problem: string;
  solution: string;
  how: string;
  result: { value: string; label: string };
};

export const caseStudies: CaseStudy[] = [
  {
    sector: "Industria",
    title: "Fábrica que perdía dinero por paradas imprevistas",
    problem:
      "Líneas de producción se detenían sin aviso; cada parada costaba horas y dinero.",
    solution:
      "Mantenimiento predictivo con sensores IoT y modelos de IA que anticipan fallos.",
    how: "Instrumentamos las máquinas, llevamos la telemetría al edge y entrenamos modelos sobre el histórico de fallos.",
    result: { value: "+38%", label: "disponibilidad de planta" },
  },
  {
    sector: "Energía",
    title: "Comercio con factura eléctrica fuera de control",
    problem:
      "Costo energético creciente y sin visibilidad de dónde se iba el consumo.",
    solution:
      "Instalación solar + monitoreo de consumo por área en tiempo real.",
    how: "Estudio de viabilidad, paneles llave en mano y tablero que muestra generación vs. consumo al instante.",
    result: { value: "-31%", label: "costo energético anual" },
  },
  {
    sector: "Servicios financieros",
    title: "Core legacy lento y caro de mantener",
    problem:
      "Sistema central rígido, costoso y difícil de escalar ante la demanda.",
    solution:
      "Modernización a arquitectura cloud-native con observabilidad total.",
    how: "Migración por fases, sin cortar el servicio, con monitoreo end-to-end desde el día uno.",
    result: { value: "-41%", label: "costo total de propiedad" },
  },
];

/* ---------------- Beneficios ---------------- */
export type Benefit = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export const benefits: Benefit[] = [
  {
    icon: TrendingDown,
    title: "Reduces costos",
    description: "Energía, infraestructura y operación más eficientes y medibles.",
  },
  {
    icon: Clock,
    title: "Decides más rápido",
    description: "Datos en vivo: dejas de esperar el informe de fin de mes.",
  },
  {
    icon: Leaf,
    title: "Operas sostenible",
    description: "Energía renovable y eficiencia con impacto ambiental real.",
  },
  {
    icon: BadgeCheck,
    title: "Trabajas con respaldo",
    description: "Equipo certificado, partners globales y procesos auditables.",
  },
];

/* ---------------- Proyectos ---------------- */
export type Project = {
  name: string;
  category: string;
  metric: string;
};

export const projects: Project[] = [
  { name: "Red eléctrica inteligente", category: "Energía · IoT", metric: "-23% pérdidas técnicas" },
  { name: "Granja solar conectada", category: "Solar · IA", metric: "+12% generación" },
  { name: "Mantenimiento predictivo", category: "Industria · IA", metric: "+38% disponibilidad" },
  { name: "Plataforma de telemetría", category: "IoT · Datos", metric: "4.2k msg/s en vivo" },
  { name: "Asistente corporativo IA", category: "IA · Software", metric: "−60% tiempo de respuesta" },
  { name: "Modernización cloud", category: "Software · Cloud", metric: "-41% TCO" },
];

/* ---------------- Testimonios ---------------- */
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

export const testimonials: Testimonial[] = [
  {
    quote:
      "Por primera vez vemos la operación en tiempo real. Las decisiones que antes tomaban una semana hoy se toman en minutos.",
    name: "Gerente de Operaciones",
    role: "Dirección de Operaciones",
    company: "Sector Industrial",
  },
  {
    quote:
      "El proyecto solar se pagó solo más rápido de lo proyectado. Y el tablero de generación nos da total tranquilidad.",
    name: "Director Administrativo",
    role: "Administración",
    company: "Sector Comercial",
  },
  {
    quote:
      "Lo que más valoramos: entregaron números, no promesas. Cada fase tuvo su métrica y la cumplieron.",
    name: "CTO",
    role: "Tecnología",
    company: "Servicios Financieros",
  },
];

/* ---------------- Partners / Certificaciones ---------------- */
export const partners = [
  "Siemens",
  "Schneider Electric",
  "AWS",
  "Microsoft",
  "Google Cloud",
  "NVIDIA",
  "Cisco",
  "SAP",
];

export const certifications = [
  "ISO 9001",
  "ISO 27001",
  "ISO 14001",
  "AWS Partner",
  "Azure Solutions",
  "PMI",
];

/* ---------------- Panel de datos (claridad) ---------------- */
export const liveMetrics = [
  { key: "solar", label: "Generación solar hoy", value: "1.42", unit: "MWh", icon: Sun },
  { key: "iot", label: "Sensores IoT activos", value: "1,284", unit: "", icon: Radio },
  { key: "uptime", label: "Disponibilidad", value: "99.99", unit: "%", icon: Gauge },
  { key: "team", label: "Profesionales", value: "20", unit: "+", icon: Users },
];
