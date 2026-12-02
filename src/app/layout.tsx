import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "André Carvalho — Full-stack & AI Application Engineer",
  description:
    "Full-stack software engineer working on digital products and AI applications.",
  metadataBase: new URL("https://and2carvalho.github.io"),
  openGraph: {
    title: "André Carvalho — Full-stack & AI Application Engineer",
    description:
      "Full-stack software engineering, AI applications and applied research.",
    url: "https://and2carvalho.github.io",
    siteName: "and2carvalho",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "André Carvalho — Full-stack & AI Application Engineer",
    description: "Full-stack software engineering, AI applications and applied research.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}

