import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prototipo Flux — Arquitectura Front-End",
  description: "Store central y flujo unidireccional (demostración)",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
