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
  title:
    "Innovación y Desarrollo · Copower — Tecnología, energía y datos que se demuestran",
  description:
    "Equipo de más de 20 profesionales que resuelve retos reales: software, IoT, IA, analítica en tiempo real y energía solar. Problema, solución y resultado medible.",
  keywords: [
    "Copower",
    "Innovación",
    "Panel solar",
    "Energía solar",
    "IoT",
    "Inteligencia Artificial",
    "Analítica en tiempo real",
    "Transformación digital",
  ],
  authors: [{ name: "Copower" }],
  openGraph: {
    title: "Copower · Innovación y Desarrollo",
    description: "Innovación que se demuestra: problema, solución y resultado.",
    locale: "es_CO",
    type: "website",
  },
  robots: { index: true, follow: true },
};

// Evita el flash de tema incorrecto antes de hidratar.
const themeScript = `
(function() {
  try {
    var t = localStorage.getItem('theme');
    var m = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (t === 'dark' || (!t && m)) document.documentElement.classList.add('dark');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${interTight.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
