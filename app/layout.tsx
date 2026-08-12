import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://upclicker.com"),
  title: {
    default: "Upclicker — Practical AI consulting",
    template: "%s — Upclicker",
  },
  description:
    "Practical AI consulting for businesses. Find what slows work down, improve the process, and use AI where it helps.",
  applicationName: "Upclicker",
  keywords: [
    "AI consulting",
    "AI workflow design",
    "AI automation for small business",
    "business process improvement",
  ],
  alternates: {
    canonical: "https://upclicker.com",
  },
  openGraph: {
    title: "Upclicker — Practical AI consulting",
    description:
      "Find what slows work down, improve the process, and use AI where it helps.",
    url: "https://upclicker.com",
    siteName: "Upclicker",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Upclicker — Practical AI consulting",
    description:
      "Practical AI consulting for real business work.",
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
