import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import "@/components/info/infoPages.css";
import SiteHeader from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/Footer";
import { CartProvider } from "@/context/CartContext";
import { getSiteUrl } from "@/lib/seo";
import AccountConsentSync from "@/components/auth/AccountConsentSync";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: {
    default: "Altavera | Frutas y verduras frescas a domicilio en Alajuela",
    template: "%s | Altavera",
  },
  description:
    "Compra frutas y verduras frescas en línea con Altavera y recibe tu pedido a domicilio en nuestra zona de cobertura de Alajuela, Costa Rica.",
  applicationName: "Altavera",
  manifest: "/manifest.webmanifest",
  openGraph: {
    siteName: "Altavera",
    locale: "es_CR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-CR">
      <body suppressHydrationWarning>
        <CartProvider>
          <AccountConsentSync />
          <SiteHeader />
          {children}
          <Footer />
        </CartProvider>
        {process.env.VERCEL_ENV === "production" && (
          <Script id="altavera-web-analytics">{`
            (function() {
            window.va = window.va || function() { (window.vaq = window.vaq || []).push(arguments); };
            const pages = new Set(["/", "/productos", "/carrito", "/checkout", "/nosotros", "/contacto",
              "/zona-de-cobertura", "/envios", "/ayuda", "/preguntas-frecuentes", "/cambios-y-devoluciones",
              "/privacidad", "/terminos-y-condiciones"]);
            window.va("beforeSend", function(event) {
              const url = new URL(event.url, location.origin);
              if (!pages.has(url.pathname)) return null;
              const clean = new URL(url.pathname, url.origin);
              for (const key of ["utm_source", "utm_medium", "utm_campaign"]) {
                const value = url.searchParams.get(key);
                if (value && /^[a-z0-9_-]{1,64}$/i.test(value)) clean.searchParams.set(key, value);
              }
              return { ...event, url: clean.href };
            });
            const analytics = document.createElement("script");
            analytics.src = "/_vercel/insights/script.js";
            document.head.appendChild(analytics);
            })();
          `}</Script>
        )}
      </body>
    </html>
  );
}
