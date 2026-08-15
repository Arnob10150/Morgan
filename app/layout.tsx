import type { Metadata } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "aos/dist/aos.css";
import "./globals.css";
import AIChatWidget from "./AIChatWidget";
import ClientEffects from "./ClientEffects";
import SiteFooter from "./components/SiteFooter";
import SiteHeader from "./components/SiteHeader";

export const metadata: Metadata = {
  title: "Morgan Design BD | Premium Apparel & Textile Manufacturing",
  description:
    "Morgan Design BD - Premium Apparel Sourcing, Product Development, and Textile Manufacturing for global brands.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Montserrat:wght@200;300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteHeader />
        <ClientEffects />
        <AIChatWidget />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
