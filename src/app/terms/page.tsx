import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Terms of Service | Skyll",
  description:
    "Read our Terms of Service to understand the rules, responsibilities, and legal agreements for using the Skyll platform.",
  robots: "index, follow",
};

export default function TermsOfServicePage() {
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
            Terms of Service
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
              1. Agreement to Terms
            </h2>
            <p className="text-muted-foreground">
              By accessing or using Skyll ("the Platform"), you agree to be
              bound by these Terms of Service ("Terms"). If you do not agree to
              these Terms, you may not access or use the Platform.
            </p>
            <p className="text-muted-foreground">
              We reserve the right to update these Terms at any time. Your
              continued use of the Platform after changes are posted constitutes
              acceptance of the modified Terms.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              2. Eligibility
            </h2>
            <p className="text-muted-foreground">To use Skyll, you must:</p>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>Be at least 16 years of age</li>
              <li>Have received a valid invitation from an administrator</li>
              <li>Provide accurate and complete registration information</li>
              <li>
                Have the authority to enter into these Terms on behalf of your
                organization (if applicable)
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              3. Account Registration
            </h2>
            <h3 className="text-xl font-semibold text-foreground">
              3.1 Invitation-Only Access
            </h3>
            <p className="text-muted-foreground">
              Skyll operates on an invitation-only basis. You may only create an
              account if you have received a valid invitation email from an
              authorized administrator or editor.
            </p>

            <h3 className="text-xl font-semibold text-foreground">
              3.2 Account Security
            </h3>
            <p className="text-muted-foreground">You are responsible for:</p>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>
                Maintaining the confidentiality of your password and account
                credentials
              </li>
              <li>
                All activities that occur under your account, whether authorized
                or not
              </li>
              <li>
                Immediately notifying us of any unauthorized use of your account
              </li>
            </ul>

            <h3 className="text-xl font-semibold text-foreground">
              3.3 Account Termination
            </h3>
            <p className="text-muted-foreground">
              We reserve the right to suspend or terminate your account at any
              time for violations of these Terms, fraudulent activity, or other
              reasons at our discretion.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              4. User Roles and Permissions
            </h2>
            <p className="text-muted-foreground">
              The Platform uses a role-based access control system:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>
                <strong>Administrator:</strong> Full system access, can manage
                all resources and settings
              </li>
              <li>
                <strong>Editor:</strong> Can manage clients, projects, tickets,
                and create invitations
              </li>
              <li>
                <strong>Client:</strong> Limited access to assigned projects and
                tickets
              </li>
            </ul>
            <p className="text-muted-foreground">
              Your role determines your permissions. You agree not to attempt to
              access features or data beyond your assigned permissions.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              5. Acceptable Use
            </h2>
            <h3 className="text-xl font-semibold text-foreground">
              5.1 Permitted Use
            </h3>
            <p className="text-muted-foreground">
              You may use the Platform to:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>Collaborate with team members on projects</li>
              <li>Manage and track tickets and tasks</li>
              <li>Share files and communicate within your organization</li>
              <li>Access features permitted by your role</li>
            </ul>

            <h3 className="text-xl font-semibold text-foreground">
              5.2 Prohibited Activities
            </h3>
            <p className="text-muted-foreground">You agree NOT to:</p>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>Violate any laws, regulations, or third-party rights</li>
              <li>Upload malicious code, viruses, or harmful content</li>
              <li>
                Attempt to gain unauthorized access to systems or accounts
              </li>
              <li>Reverse engineer, decompile, or disassemble the Platform</li>
              <li>Scrape, data mine, or extract data in bulk</li>
              <li>Impersonate others or provide false information</li>
              <li>Use the Platform for spam, phishing, or harassment</li>
              <li>Interfere with or disrupt the Platform's functionality</li>
              <li>Resell or sublicense access to the Platform</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              6. Intellectual Property
            </h2>
            <h3 className="text-xl font-semibold text-foreground">
              6.1 Platform Ownership
            </h3>
            <p className="text-muted-foreground">
              Skyll and its original content, features, and functionality are
              owned by us and are protected by international copyright,
              trademark, patent, trade secret, and other intellectual property
              laws.
            </p>

            <h3 className="text-xl font-semibold text-foreground">
              6.2 Your Content
            </h3>
            <p className="text-muted-foreground">
              You retain all rights to content you upload ("Your Content"). By
              uploading content, you grant us a limited, worldwide,
              non-exclusive license to:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>Store, process, and display Your Content</li>
              <li>Enable Platform features (sharing, collaboration)</li>
              <li>Back up Your Content for disaster recovery purposes</li>
            </ul>
            <p className="text-muted-foreground">
              This license ends when you delete Your Content or your account.
            </p>

            <h3 className="text-xl font-semibold text-foreground">
              6.3 Feedback
            </h3>
            <p className="text-muted-foreground">
              If you provide feedback, suggestions, or ideas about the Platform,
              we may use them without obligation to you.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              7. Data and Privacy
            </h2>
            <p className="text-muted-foreground">
              Your use of the Platform is also governed by our{" "}
              <Link href="/privacy" className="text-primary hover:underline">
                Privacy Policy
              </Link>
              , which explains how we collect, use, and protect your personal
              data in compliance with GDPR and other privacy laws.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              8. Service Availability
            </h2>
            <p className="text-muted-foreground">
              While we strive for 99.9% uptime, we do not guarantee
              uninterrupted access to the Platform. We may:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>
                Perform scheduled maintenance (with advance notice where
                possible)
              </li>
              <li>Temporarily suspend the Platform for urgent repairs</li>
              <li>Modify or discontinue features with reasonable notice</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              9. Disclaimers and Limitations of Liability
            </h2>
            <h3 className="text-xl font-semibold text-foreground">
              9.1 Disclaimer
            </h3>
            <p className="text-muted-foreground">
              THE PLATFORM IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT
              WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT
              LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR
              PURPOSE, OR NON-INFRINGEMENT.
            </p>

            <h3 className="text-xl font-semibold text-foreground">
              9.2 Limitation of Liability
            </h3>
            <p className="text-muted-foreground">
              TO THE MAXIMUM EXTENT PERMITTED BY LAW, WE SHALL NOT BE LIABLE FOR
              ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE
              DAMAGES, INCLUDING LOSS OF PROFITS, DATA, OR USE, ARISING OUT OF
              OR RELATED TO THE PLATFORM.
            </p>
            <p className="text-muted-foreground">
              OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT PAID BY YOU (IF
              ANY) FOR THE PLATFORM IN THE 12 MONTHS PRECEDING THE CLAIM.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              10. Indemnification
            </h2>
            <p className="text-muted-foreground">
              You agree to indemnify and hold harmless Skyll and its officers,
              directors, employees, and agents from any claims, damages, losses,
              liabilities, and expenses (including legal fees) arising from:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>Your use of the Platform</li>
              <li>Your violation of these Terms</li>
              <li>Your violation of any rights of another party</li>
              <li>Your Content</li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              11. Dispute Resolution
            </h2>
            <h3 className="text-xl font-semibold text-foreground">
              11.1 Informal Resolution
            </h3>
            <p className="text-muted-foreground">
              Before filing a claim, please contact us at support@skyll.com to
              resolve the issue informally.
            </p>

            <h3 className="text-xl font-semibold text-foreground">
              11.2 Governing Law
            </h3>
            <p className="text-muted-foreground">
              These Terms are governed by the laws of [Your Jurisdiction],
              without regard to conflict of law principles.
            </p>

            <h3 className="text-xl font-semibold text-foreground">
              11.3 Arbitration
            </h3>
            <p className="text-muted-foreground">
              Any disputes shall be resolved through binding arbitration in
              [Your Jurisdiction], except where prohibited by law.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              12. Termination
            </h2>
            <p className="text-muted-foreground">
              You may terminate your account at any time by contacting support.
              Upon termination:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>Your access to the Platform will cease immediately</li>
              <li>We will delete your personal data within 30 days</li>
              <li>
                Some data may be retained as required by law or for legitimate
                business purposes
              </li>
            </ul>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              13. Severability
            </h2>
            <p className="text-muted-foreground">
              If any provision of these Terms is found to be unenforceable, the
              remaining provisions will remain in full force and effect.
            </p>
          </section>

          <section className="mb-8">
            <h2 className="text-2xl font-semibold text-foreground">
              14. Contact Information
            </h2>
            <p className="text-muted-foreground">
              For questions about these Terms, contact us at:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground">
              <li>
                Email:{" "}
                <a
                  href="mailto:legal@skyll.com"
                  className="text-primary hover:underline"
                >
                  legal@skyll.com
                </a>
              </li>
              <li>Address: [Your Company Address]</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
