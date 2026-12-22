import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aurelia Atelier — Gold, worn every day",
  description: "Fine jewellery cast solid in recycled 14k gold, made to be worn daily and repaired for life.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
        <link rel="preload" as="image" href="/img/hero.webp" />
        <style>{`:root{--f-cormorant:'Cormorant Garamond',Georgia,serif;--f-jost:'Jost',system-ui,sans-serif}`}</style>
      </head>
      <body>{children}</body>
    </html>
  );
}
