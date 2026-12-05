import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for Twyford Tiles Kenya website.',
}

export default function PrivacyPolicyPage() {
  const year = new Date().getFullYear()

  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        breadcrumbs={[{ name: 'Privacy Policy', href: '/privacy-policy' }]}
      />

      <div className="container-page py-8 md:py-12">
        <div className="mx-auto max-w-3xl space-y-8">
          <div className="prose prose-sm max-w-none">
            <p className="text-muted-foreground">
              Last updated: {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>

            <section>
              <h2 className="font-display text-xl font-medium">1. Introduction</h2>
              <p className="mt-3 text-muted-foreground">
                {siteConfig.legalName} ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our website {siteConfig.url}.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium">2. Information We Collect</h2>
              <p className="mt-3 text-muted-foreground">
                We may collect the following types of information:
              </p>
              <ul className="mt-3 space-y-2 text-muted-foreground">
                <li>• Contact information you provide when requesting quotes or placing orders (name, phone number, email, delivery location)</li>
                <li>• Order details (products, quantities, preferences)</li>
                <li>• Technical data such as IP address, browser type, and device information for analytics purposes</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium">3. How We Use Your Information</h2>
              <p className="mt-3 text-muted-foreground">
                We use your information to:
              </p>
              <ul className="mt-3 space-y-2 text-muted-foreground">
                <li>• Process and fulfill your orders</li>
                <li>• Provide quotations and respond to inquiries</li>
                <li>• Arrange delivery and communicate about your order</li>
                <li>• Improve our website and services</li>
                <li>• Comply with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium">4. Data Sharing</h2>
              <p className="mt-3 text-muted-foreground">
                We do not sell your personal information to third parties. We may share your information only with:
              </p>
              <ul className="mt-3 space-y-2 text-muted-foreground">
                <li>• Service providers who assist in order fulfillment and delivery</li>
                <li>• WhatsApp/Meta for order communication (as per their privacy policy)</li>
                <li>• Authorities when required by law</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium">5. Data Security</h2>
              <p className="mt-3 text-muted-foreground">
                We implement appropriate security measures to protect your information. However, no method of transmission over the internet is completely secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium">6. Your Rights</h2>
              <p className="mt-3 text-muted-foreground">
                You have the right to:
              </p>
              <ul className="mt-3 space-y-2 text-muted-foreground">
                <li>• Access your personal information</li>
                <li>• Request correction of inaccurate information</li>
                <li>• Request deletion of your information</li>
                <li>• Object to processing of your information</li>
              </ul>
              <p className="mt-3 text-muted-foreground">
                To exercise these rights, please contact us at {siteConfig.contact.email}.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium">7. Cookies</h2>
              <p className="mt-3 text-muted-foreground">
                We use cookies and similar technologies to improve your browsing experience, analyze site traffic, and for security purposes. You can control cookie settings through your browser.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium">8. Third-Party Services</h2>
              <p className="mt-3 text-muted-foreground">
                Our website may contain links to third-party services, including WhatsApp. These services have their own privacy policies, and we are not responsible for their practices.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium">9. Changes to This Policy</h2>
              <p className="mt-3 text-muted-foreground">
                We may update this Privacy Policy from time to time. We will notify you of significant changes by posting the new policy on this page.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium">10. Contact Us</h2>
              <p className="mt-3 text-muted-foreground">
                If you have questions about this Privacy Policy, please contact us:
              </p>
              <ul className="mt-3 space-y-2 text-muted-foreground">
                <li>• Email: {siteConfig.contact.email}</li>
                <li>• Phone: {siteConfig.contact.phoneDisplay}</li>
              </ul>
            </section>

            <p className="mt-8 text-sm text-muted-foreground">
              © {year} {siteConfig.legalName}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
