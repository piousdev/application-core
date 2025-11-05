/**
 * App layout component
 * For authenticated application pages (dashboard, projects, etc.)
 */

import type React from "react";
import { Footer } from "./footer";
import { Header } from "./header";

interface AppLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export function AppLayout({ children, className }: AppLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Header variant="authenticated" />
      <main className={className} style={{ marginTop: "4rem" }}>
        {children}
      </main>
      <Footer />
    </div>
  );
}
