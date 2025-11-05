/**
 * Main layout component
 * For marketing/public pages
 */

import type React from "react";
import { Footer } from "./footer";
import { Header } from "./header";

interface MainLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export function MainLayout({ children, className }: MainLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header variant="default" />
      <main className={className} style={{ marginTop: "4rem" }}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
