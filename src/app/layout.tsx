import type { Metadata } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Andrés Sbrancia — Dirección creativa y gestión cultural",
  description:
    "Portfolio de Andrés Sbrancia: dirección creativa, producción de eventos, comisariado artístico, branding y gestión cultural. Valencia.",
  icons: { icon: "/images/as-logo.svg" },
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
