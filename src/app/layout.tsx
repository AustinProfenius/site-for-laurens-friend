import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Toaster } from "sonner";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://jackreilly.org";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Jack Reilly — Finance Risk Associate",
    template: "%s — Jack Reilly",
  },
  description:
    "Jack Reilly is a Finance Risk Associate at Wells Fargo focused on enterprise risk strategy, planning, and governance. A Mizzou graduate based in Charlotte, NC.",
  keywords: [
    "Jack Reilly",
    "Finance Risk Associate",
    "Wells Fargo",
    "Charlotte",
    "University of Missouri",
    "Risk Strategy",
  ],
  authors: [{ name: "Jack Reilly" }],
  creator: "Jack Reilly",
  openGraph: {
    type: "profile",
    title: "Jack Reilly — Finance Risk Associate",
    description:
      "Finance Risk Associate at Wells Fargo. Strategy, Planning, and Governance. Mizzou alum based in Charlotte, NC.",
    url: siteUrl,
    siteName: "Jack Reilly",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jack Reilly — Finance Risk Associate",
    description:
      "Finance Risk Associate at Wells Fargo. Strategy, Planning, and Governance.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Navigation />
          <main className="flex-1">{children}</main>
          <Footer />
          <Toaster
            position="bottom-right"
            theme="system"
            toastOptions={{
              classNames: {
                toast:
                  "border border-[color:var(--hairline)] bg-[color:var(--card)] text-foreground",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
