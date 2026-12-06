import type { Metadata } from "next";
import "./globals.css";

const title = "Syed Mashkur Billah | AI Systems & Software Engineering Researcher";
const description =
  "Portfolio of Syed Mashkur Billah, a software engineering researcher and Universiti Malaya graduate specialising in AI, Retrieval-Augmented Generation (RAG) architectures and data-driven systems.";

// Set NEXT_PUBLIC_SITE_URL to the live domain so shared links get an absolute preview-image URL.
// On Vercel the deployment URL is used automatically.
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    type: "profile",
    title,
    description,
    url: "/",
    siteName: "Syed Mashkur Billah",
    locale: "en_US",
    firstName: "Syed Mashkur",
    lastName: "Billah",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

const themeScript = `
  try {
    const theme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldUseDark = theme === "dark" || (!theme && prefersDark);

    document.documentElement.classList.toggle("dark", shouldUseDark);
    document.documentElement.style.colorScheme = shouldUseDark ? "dark" : "light";
  } catch {
  }
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
