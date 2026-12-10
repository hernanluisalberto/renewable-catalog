import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { CartProvider } from "./components/CartContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TodoEncargoAqui — Tu Catálogo Digital",
  description:
    "¡Lo buscas, lo encuentras, lo pides! Explora nuestro catálogo, agrega productos a tu carrito y haz tu pedido por WhatsApp.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-background font-sans text-foreground antialiased`}
      >
        <CartProvider>
          <div className="flex min-h-screen flex-col">
            <Header />

            <div className="flex-1">{children}</div>

            <Suspense fallback={null}>
              <Footer />
            </Suspense>
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
