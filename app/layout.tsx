import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://upclicker.com"),
  title: {
    default: "Upclicker — Make AI useful",
    template: "%s — Upclicker",
  },
  description:
    "Start getting real results with practical AI systems. Find what slows work down, improve the process, and use AI where it helps.",
  applicationName: "Upclicker",
  alternates: {
    canonical: "https://upclicker.com",
  },
  openGraph: {
    title: "Upclicker — Make AI useful",
    description:
      "Start getting real results with practical AI systems. Find what slows work down, improve the process, and use AI where it helps.",
    url: "https://upclicker.com",
    siteName: "Upclicker",
    type: "website",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Upclicker — AI that removes work",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "Upclicker — Make AI useful",
    description: "Start getting real results with AI.",
    images: ["/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#02050d",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
