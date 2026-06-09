import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400","500","600","700","800","900"]
});

export const metadata: Metadata = {
  title: "ArchiSoluciones — Servicios Profesionales",
  description: "Soluciones profesionales cuando las necesitas. Conectamos clientes con profesionales verificados.",
  manifest: "/manifest.json",
  themeColor: "#0E2341",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className={inter.variable} style={{ margin:0, padding:0 }}>
        {children}
      </body>
    </html>
  );
}
