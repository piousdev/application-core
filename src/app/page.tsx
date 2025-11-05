import Link from "next/link";
import { MainLayout } from "@/components/layout";

export default function Home() {
  return (
    <MainLayout>
      {/* Bento Box Hero Section */}
      <section className="h-[calc(100vh-5rem)] py-6 px-6 sm:px-8 lg:px-12 flex items-center">
        <div className="max-w-7xl mx-auto w-full">
          {/* Hero Text */}
          <div className="text-center mb-6">
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-normal leading-tight max-w-3xl mx-auto">
              We help teams create exceptional client experiences through
              seamless collaboration
            </h1>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 lg:gap-4">
            {/* Top Left - Stat Card */}
            <div className="lg:col-span-4 bg-card border border-border p-4 lg:p-6 flex flex-col justify-between min-h-[180px] lg:min-h-[200px] rounded-3xl">
              <div className="space-y-3">
                <div className="font-display text-4xl lg:text-5xl font-bold tracking-tight">
                  +200%
                </div>
                <p className="text-sm lg:text-base text-muted-foreground">
                  Faster project delivery with streamlined workflows
                </p>
              </div>
              <div className="mt-4">
                <h3 className="font-display text-base lg:text-lg font-semibold mb-2">
                  How Skyll transforms agency operations
                </h3>
                <Link
                  href="/overview"
                  className="inline-flex items-center gap-2 text-primary hover:underline font-medium text-sm"
                >
                  <span>↳</span>
                  Read story
                </Link>
              </div>
            </div>

            {/* Top Right - Hero Image Card */}
            <div className="lg:col-span-8 bg-primary/10 overflow-hidden relative min-h-[180px] lg:min-h-[200px] rounded-3xl">
              <div className="absolute inset-0 flex items-end p-4 lg:p-6 bg-gradient-to-br from-primary/20 to-primary/5">
                <div className="space-y-2">
                  <div className="bg-background/90 backdrop-blur-sm rounded-xl px-3 py-1.5 inline-block">
                    <span className="font-display text-lg lg:text-xl font-bold">
                      SKYLL
                    </span>
                  </div>
                  <p className="text-base lg:text-lg font-semibold max-w-md">
                    Empowering teams to deliver exceptional client experiences
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Row - 3 Feature Cards */}

            {/* Bottom Left - Feature 1 */}
            <div className="lg:col-span-4 bg-card border border-border p-4 lg:p-6 flex flex-col justify-between min-h-[160px] lg:min-h-[180px] rounded-3xl">
              <div>
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <svg
                    className="w-5 h-5 text-primary"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M9 3v18" />
                  </svg>
                </div>
                <h3 className="font-display text-base lg:text-lg font-semibold mb-2">
                  Real-time collaboration made simple
                </h3>
                <p className="text-muted-foreground text-sm mb-3">
                  Keep everyone aligned with instant updates
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-primary hover:underline font-medium text-sm"
              >
                <span>↳</span>
                Learn more
              </Link>
            </div>

            {/* Bottom Middle - Feature 2 */}
            <div className="lg:col-span-4 bg-card border border-border p-4 lg:p-6 flex flex-col justify-between min-h-[160px] lg:min-h-[180px] rounded-3xl">
              <div>
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <svg
                    className="w-5 h-5 text-primary"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                    <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
                    <line x1="12" y1="22.08" x2="12" y2="12" />
                  </svg>
                </div>
                <h3 className="font-display text-base lg:text-lg font-semibold mb-2">
                  Powerful project insights at your fingertips
                </h3>
                <p className="text-muted-foreground text-sm mb-3">
                  Track progress and make data-driven decisions
                </p>
              </div>
              <Link
                href="/work"
                className="inline-flex items-center gap-2 text-primary hover:underline font-medium text-sm"
              >
                <span>↳</span>
                See examples
              </Link>
            </div>

            {/* Bottom Right - Feature 3 */}
            <div className="lg:col-span-4 bg-card border border-border p-4 lg:p-6 flex flex-col justify-between min-h-[160px] lg:min-h-[180px] rounded-3xl">
              <div>
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                  <svg
                    className="w-5 h-5 text-primary"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <h3 className="font-display text-base lg:text-lg font-semibold mb-2">
                  Enterprise-grade security and compliance
                </h3>
                <p className="text-muted-foreground text-sm mb-3">
                  GDPR compliant with bank-level encryption
                </p>
              </div>
              <Link
                href="/overview"
                className="inline-flex items-center gap-2 text-primary hover:underline font-medium text-sm"
              >
                <span>↳</span>
                Read more
              </Link>
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
