import type { Metadata, Viewport } from "next";
import { LanguageProvider } from "@/app/components/language-provider";
import { SiteHeader } from "@/app/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: "EVA AI MARKET | Global AI Services",
  description: "Discover trusted AI tools and digital services with clear pricing and global support.",
  applicationName: "EVA AI MARKET",
  robots: { index: true, follow: true }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f5f9ff"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <SiteHeader />
          <main>{children}</main>
          <footer className="site-footer">
            <div className="container footer-inner">
              <a className="brand" href="/"><span className="brand-mark">E</span><span>EVA AI MARKET</span></a>
              <p>Digital services, made simple.</p>
              <span>© {new Date().getFullYear()} EVA AI MARKET</span>
            </div>
          </footer>
        </LanguageProvider>
      </body>
    </html>
  );
}
