import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Privacy Policy | Skyll",
  description:
    "Learn how Skyll collects, uses, and protects your personal data. Our privacy policy explains your rights under GDPR and other data protection laws.",
  robots: "index, follow",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background px-4 py-12">
      <div className="mx-auto max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Button asChild variant="ghost" size="sm" className="mb-4">
            <Link href="/auth/login">
              <ArrowLeft className="mr-2 size-4" />
              Back to Login
            </Link>
          </Button>
          <h1 className="font-display text-4xl font-bold tracking-tight text-foreground">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Last updated:{" "}
            {new Date().toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              1. Introduction
            </h2>
            <p className="text-muted-foreground">
              Skyll ("we", "our", or "us") is committed to protecting your
              privacy and ensuring the security of your personal data. This
              Privacy Policy explains how we collect, use, disclose, and
              safeguard your information when you use our platform.
            </p>
            <p className="text-muted-foreground">
              We comply with the General Data Protection Regulation (GDPR), the
              California Consumer Privacy Act (CCPA), and other applicable data
              protection laws.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              2. Data Controller
            </h2>
            <p className="text-muted-foreground">
              Skyll is the data controller responsible for your personal data.
              If you have any questions about this policy or our data practices,
              please contact us at:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>Email: privacy@skyll.com</li>
              <li>Address: [Your Company Address]</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              3. Information We Collect
            </h2>

            <h3 className="text-xl font-semibold text-foreground">
              3.1 Information You Provide
            </h3>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>
                <strong>Account Information:</strong> Name, email address,
                password (encrypted)
              </li>
              <li>
                <strong>Profile Information:</strong> Any additional information
                you choose to add to your profile
              </li>
              <li>
                <strong>Communication Data:</strong> Comments, tickets, and
                messages you send through our platform
              </li>
              <li>
                <strong>File Uploads:</strong> Documents and files you upload to
                projects or tickets
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-foreground">
              3.2 Automatically Collected Information
            </h3>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>
                <strong>Log Data:</strong> IP address, browser type, pages
                visited, timestamps
              </li>
              <li>
                <strong>Session Data:</strong> Authentication tokens, session
                duration
              </li>
              <li>
                <strong>Device Information:</strong> Device type, operating
                system, user agent
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              4. How We Use Your Information
            </h2>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>
                <strong>Provide Services:</strong> To create and manage your
                account, enable platform features
              </li>
              <li>
                <strong>Communication:</strong> To send transactional emails
                (verification, password reset)
              </li>
              <li>
                <strong>Security:</strong> To detect fraud, abuse, and
                unauthorized access
              </li>
              <li>
                <strong>Improvement:</strong> To analyze usage patterns and
                improve our platform
              </li>
              <li>
                <strong>Legal Compliance:</strong> To comply with legal
                obligations and enforce our terms
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              5. Legal Basis for Processing (GDPR)
            </h2>
            <p className="text-muted-foreground">
              We process your personal data under the following legal bases:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>
                <strong>Contractual Necessity:</strong> To provide the services
                you've requested
              </li>
              <li>
                <strong>Legitimate Interests:</strong> To improve our platform,
                prevent fraud, and ensure security
              </li>
              <li>
                <strong>Legal Obligation:</strong> To comply with applicable
                laws and regulations
              </li>
              <li>
                <strong>Consent:</strong> Where you have explicitly consented
                (e.g., marketing communications)
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              6. Data Sharing and Disclosure
            </h2>
            <p className="text-muted-foreground">
              We do not sell your personal data. We may share your information
              with:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>
                <strong>Service Providers:</strong> Cloud hosting (Cloudflare,
                Neon), email services (Resend), error tracking (Sentry)
              </li>
              <li>
                <strong>Legal Requirements:</strong> When required by law or to
                protect our rights
              </li>
              <li>
                <strong>Business Transfers:</strong> In the event of a merger,
                acquisition, or sale of assets
              </li>
              <li>
                <strong>With Your Consent:</strong> When you explicitly
                authorize sharing
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              7. Data Retention
            </h2>
            <p className="text-muted-foreground">
              We retain your personal data only as long as necessary to:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>Provide our services to you</li>
              <li>Comply with legal obligations</li>
              <li>Resolve disputes and enforce agreements</li>
            </ul>
            <p className="text-muted-foreground">
              When you delete your account, we will delete or anonymize your
              personal data within 30 days, except where retention is required
              by law.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              8. Your Rights (GDPR & CCPA)
            </h2>
            <p className="text-muted-foreground">You have the right to:</p>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>
                <strong>Access:</strong> Request a copy of your personal data
              </li>
              <li>
                <strong>Rectification:</strong> Correct inaccurate or incomplete
                data
              </li>
              <li>
                <strong>Erasure:</strong> Request deletion of your personal data
                ("right to be forgotten")
              </li>
              <li>
                <strong>Restriction:</strong> Limit how we use your data
              </li>
              <li>
                <strong>Data Portability:</strong> Receive your data in a
                structured, machine-readable format
              </li>
              <li>
                <strong>Object:</strong> Object to processing based on
                legitimate interests
              </li>
              <li>
                <strong>Withdraw Consent:</strong> Withdraw consent at any time
                (where processing is based on consent)
              </li>
            </ul>
            <p className="text-muted-foreground">
              To exercise these rights, contact us at{" "}
              <a
                href="mailto:privacy@skyll.com"
                className="text-primary hover:underline"
              >
                privacy@skyll.com
              </a>
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              9. Data Security
            </h2>
            <p className="text-muted-foreground">
              We implement industry-standard security measures to protect your
              data:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>Passwords hashed using scrypt algorithm</li>
              <li>Data encrypted in transit (TLS/SSL)</li>
              <li>Data encrypted at rest in our databases</li>
              <li>Regular security audits and penetration testing</li>
              <li>Access controls and authentication requirements</li>
              <li>Session management with automatic expiration</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              10. International Data Transfers
            </h2>
            <p className="text-muted-foreground">
              Your data may be transferred to and processed in countries outside
              your country of residence. We ensure appropriate safeguards are in
              place, including:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>Standard Contractual Clauses (SCCs) approved by the EU</li>
              <li>Adequacy decisions by the European Commission</li>
              <li>Privacy Shield certification (where applicable)</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              11. Children's Privacy
            </h2>
            <p className="text-muted-foreground">
              Our platform is not intended for children under 16 years of age.
              We do not knowingly collect personal data from children. If you
              believe we have collected data from a child, please contact us
              immediately.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              12. Cookies and Tracking
            </h2>
            <p className="text-muted-foreground">
              We use essential cookies and similar technologies to:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>Maintain your session and keep you logged in</li>
              <li>Remember your preferences</li>
              <li>Analyze platform usage (with your consent)</li>
            </ul>
            <p className="text-muted-foreground">
              You can control cookies through your browser settings. Note that
              disabling essential cookies may affect platform functionality.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              13. Changes to This Policy
            </h2>
            <p className="text-muted-foreground">
              We may update this Privacy Policy from time to time. We will
              notify you of significant changes by email or through a prominent
              notice on our platform. Your continued use of Skyll after changes
              constitutes acceptance of the updated policy.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              14. Contact & Complaints
            </h2>
            <p className="text-muted-foreground">
              For privacy-related questions or to exercise your rights:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>
                Email:{" "}
                <a
                  href="mailto:privacy@skyll.com"
                  className="text-primary hover:underline"
                >
                  privacy@skyll.com
                </a>
              </li>
              <li>Response time: Within 30 days</li>
            </ul>
            <p className="text-muted-foreground">
              If you're not satisfied with our response, you have the right to
              lodge a complaint with your local data protection authority.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
