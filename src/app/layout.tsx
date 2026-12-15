import type { ReactNode } from "react";
import type { Metadata } from "next";
import "./globals.css";
import { MockingGate } from "./providers/MockingGate";
import { QueryProvider } from "./providers/QueryProvider";

export const metadata: Metadata = {
  title: "RobustCart",
  description: "Mini carrito con verificación de inventario asíncrona",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      {/* Browser extensions can add attributes to <body> before React loads (e.g. cz-shortcut-listen). */}
      <body suppressHydrationWarning className="antialiased lg:h-dvh lg:overflow-hidden">
        <MockingGate>
          <QueryProvider>{children}</QueryProvider>
        </MockingGate>
      </body>
    </html>
  );
}
