import type { Metadata } from "next";
import { Lato, Open_Sans } from "next/font/google";
import { QuoteCartProvider } from "@/components/QuoteCart";
import { site } from "@/lib/site";
import "./globals.css";

const heading = Open_Sans({ variable: "--font-heading", subsets: ["latin"], weight: ["600", "700"] });
const body = Lato({ variable: "--font-body", subsets: ["latin"], weight: ["400", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Corporate Gifts & Employee Welcome Kits in Chennai`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, locale: "en_IN", type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${heading.variable} ${body.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <QuoteCartProvider>{children}</QuoteCartProvider>
      </body>
    </html>
  );
}
