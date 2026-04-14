import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";

export const metadata: Metadata = {
  title: "Chase & Sons Plumbing | Emergency Service 24/7",
  description: "Master plumbers with 40+ years experience. We fix it right the first time — guaranteed. Emergency service available.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="skip-link" style={{
          position: "absolute",
          left: "-9999px",
          zIndex: 9999,
        }}>
          Skip to main content
        </a>
        <Nav brandName="CHASE & SONS" />
        <SmoothScrollProvider>
          <main id="main-content">
            {children}
          </main>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}