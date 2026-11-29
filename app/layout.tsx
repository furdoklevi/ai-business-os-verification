import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Business OS — Deployment Verification",
  description:
    "A verification deployment confirming that an AI Business OS instance is live, secure, and operating as intended.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <a href="/" className="brand">
              AI Business OS
            </a>
            <nav aria-label="Primary">
              <a className="nav-link" href="/#status-form">
                Status &amp; Contact
              </a>
            </nav>
          </div>
        </header>
        <main>{children}</main>
        <footer className="site-footer">
          <div className="container footer-inner">
            <p className="footer-brand">AI Business OS</p>
            <p className="footer-lang">Site language: English</p>
            <a className="footer-link" href="/#status-form">
              Report an issue or ask a question
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
