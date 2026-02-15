import type { Metadata } from "next";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "DaddyClaw — Your Personal AI. No Setup. No Servers.",
  description:
    "OpenClaw is the most powerful personal AI assistant ever built. We host it for you — just sign in your apps and start talking.",
  openGraph: {
    title: "DaddyClaw — Your Personal AI. No Setup. No Servers.",
    description:
      "OpenClaw is the most powerful personal AI assistant ever built. We host it for you.",
    url: "https://daddyclaw.com",
    siteName: "DaddyClaw",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@400;600;700;800&family=DM+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="noise-bg">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
