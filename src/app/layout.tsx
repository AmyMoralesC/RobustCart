import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "RobustCart",
  description: "Mini carrito con verificación de inventario asíncrona",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
