import type { ReactNode } from "react";
import "./globals.css";
import { QueryProvider } from "./providers/QueryProvider";

export const metadata = {
  title: "RobustCart",
  description: "Mini carrito con verificación de inventario asíncrona",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-neutral-100 text-neutral-900">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
