import type { Metadata } from 'next'
import { PageHeader } from '@/components/shared/page-header'
import { siteConfig } from '@/lib/site-config'

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and conditions for Twyford Tiles Kenya website.',
}

export default function TermsPage() {
  const year = new Date().getFullYear()

  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Terms & Conditions"
        breadcrumbs={[{ name: 'Terms & Conditions', href: '/terms' }]}
      />

      <div className="container-page py-8 md:py-12">
        <div className="mx-auto max-w-3xl space-y-8">
          <div className="prose prose-sm max-w-none">
            <p className="text-muted-foreground">
              Last updated: {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>

            <section>
              <h2 className="font-display text-xl font-medium">1. Acceptance of Terms</h2>
              <p className="mt-3 text-muted-foreground">
                By accessing and using {siteConfig.url}, you accept and agree to be bound by these Terms & Conditions. If you do not agree to these terms, please do not use this website.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium">2. Changes to Terms</h2>
              <p className="mt-3 text-muted-foreground">
                {siteConfig.legalName} reserves the right to modify these terms at any time. Changes will be effective immediately upon posting. Your continued use of the website constitutes acceptance of the modified terms.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium">3. Products and Pricing</h2>
              <p className="mt-3 text-muted-foreground">
                All prices are displayed in Kenya Shillings (KES) and are subject to change without notice. While we strive for accuracy, we do not warrant that product descriptions or pricing are error-free. We reserve the right to correct errors and update pricing at any time.
              </p>
              <p className="mt-3 text-muted-foreground">
                Some products may be marked "Price on request". These items require a custom quotation which will be provided by our team.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium">4. Orders and Payment</h2>
              <p className="mt-3 text-muted-foreground">
                Orders are submitted through WhatsApp for confirmation. No payment is taken through this website. Payment arrangements are made directly with our team after order confirmation.
              </p>
              <p className="mt-3 text-muted-foreground">
                We reserve the right to refuse or cancel any order for any reason, including product unavailability, errors in pricing, or suspected fraud.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium">5. Delivery</h2>
              <p className="mt-3 text-muted-foreground">
                Delivery charges are calculated based on location and order size, and are confirmed with you before payment. Delivery times are estimates and not guaranteed.
              </p>
              <p className="mt-3 text-muted-foreground">
                Risk of loss transfers to you upon delivery. Please inspect goods upon receipt and report any damage immediately.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium">6. Returns and Refunds</h2>
              <p className="mt-3 text-muted-foreground">
                Due to the nature of tiles, returns are generally not accepted unless goods are defective or damaged upon delivery. Please contact us within 48 hours of delivery if you receive damaged or incorrect items.
              </p>
              <p className="mt-3 text-muted-foreground">
                Custom orders and special-order items cannot be returned or refunded.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium">7. Product Information</h2>
              <p className="mt-3 text-muted-foreground">
                While we endeavor to provide accurate product images and descriptions, variations may occur due to monitor settings, batch differences, and natural characteristics of tiles. We recommend viewing physical samples before placing large orders.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium">8. Intellectual Property</h2>
              <p className="mt-3 text-muted-foreground">
                All content on this website, including text, images, logos, and design, is the property of {siteConfig.legalName} or its licensors and is protected by copyright and other intellectual property laws.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium">9. Limitation of Liability</h2>
              <p className="mt-3 text-muted-foreground">
                To the fullest extent permitted by law, {siteConfig.legalName} shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of this website or products purchased through it.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium">10. Indemnification</h2>
              <p className="mt-3 text-muted-foreground">
                You agree to indemnify and hold {siteConfig.legalName} harmless from any claims arising from your use of this website or violation of these terms.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium">11. Governing Law</h2>
              <p className="mt-3 text-muted-foreground">
                These terms are governed by the laws of Kenya. Any disputes shall be subject to the exclusive jurisdiction of Kenyan courts.
              </p>
            </section>

            <section>
              <h2 className="font-display text-xl font-medium">12. Contact Information</h2>
              <p className="mt-3 text-muted-foreground">
                For questions about these Terms & Conditions, please contact us:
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
