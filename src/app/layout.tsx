import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Inter_Tight } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Innovación y Desarrollo · Copower — IoT, IA, Analítica y Energías Renovables",
  description:
    "Equipo de más de 20 profesionales certificados en tecnologías de la información, IoT, IA, analítica de datos en tiempo real y energías renovables. Partners internacionales y laboratorios propios de IA.",
  keywords: [
    "Copower",
    "Innovación",
    "Desarrollo",
    "IoT",
    "Inteligencia Artificial",
    "Analítica en tiempo real",
    "Energías renovables",
    "Transformación digital",
  ],
  authors: [{ name: "Copower" }],
  openGraph: {
    title: "Copower · Innovación y Desarrollo",
    description:
      "Innovación que conecta tecnología, energía y datos en tiempo real.",
    locale: "es_CO",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${interTight.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
