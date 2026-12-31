import type { Metadata } from "next";
import { Suspense } from "react";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/SiteShell";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "REDFORT — Traditional Architecture, Premium Decking & Outdoor Structures",
    template: "%s | REDFORT",
  },
  description:
    "REDFORT WOOD WORKS LLC OPC specializes in traditional architectural works, premium outdoor decking, timber and woven structures, shade pergolas, and SAYRUO composite products in the UAE.",
  openGraph: {
    title: "REDFORT — Rooted in Tradition. Crafted for Tomorrow.",
    description:
      "Traditional craftsmanship, premium decking, and exceptional outdoor architecture. UAE stockist of SAYRUO composite products made in Malaysia.",
    type: "website",
    locale: "en_AE",
    siteName: "REDFORT",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="font-sans antialiased bg-ivory text-espresso overflow-x-clip">
        <Suspense fallback={null}>
          <SiteShell>{children}</SiteShell>
        </Suspense>
      </body>
    </html>
  );
}
