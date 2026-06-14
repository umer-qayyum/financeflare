import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'FinanceFlare Privacy Policy — how we collect, use, and protect your data.',
  alternates: { canonical: `${process.env.NEXT_PUBLIC_SITE_URL}/privacy` },
}

const SECTIONS = [
  {
    title: '1. Information We Collect',
    content: `We collect information you provide directly (such as when you subscribe to our newsletter, contact us, or leave comments), as well as data collected automatically when you visit our site. Automatically collected data may include your IP address, browser type, operating system, referring URLs, pages visited, and time spent on pages.`,
  },
  {
    title: '2. Cookies and Tracking',
    content: `We use cookies and similar tracking technologies to enhance your experience. These include session cookies (essential for site function), analytics cookies (to understand traffic patterns), and advertising cookies (to serve relevant ads via Google AdSense). You may disable cookies in your browser settings; however, some features may not function correctly.`,
  },
  {
    title: '3. Google AdSense',
    content: `FinanceFlare participates in the Google AdSense program. Google may use cookies to serve ads based on your prior visits to our site or other sites on the internet. Google's use of advertising cookies enables it and its partners to serve ads based on your visits. You can opt out of personalised advertising by visiting Google's Ads Settings.`,
  },
  {
    title: '4. Analytics',
    content: `We use Google Analytics to understand how visitors interact with our site. Google Analytics collects data such as how often you visit, what pages you visit, and what sites you visited prior to FinanceFlare. We use this data solely to improve our content and user experience. Google Analytics data is governed by Google's privacy policy.`,
  },
  {
    title: '5. Newsletter & Email',
    content: `If you subscribe to our newsletter, we store your email address to send you periodic emails. You may unsubscribe at any time by clicking the unsubscribe link in any email or by contacting us directly. We do not sell or share your email address with third parties.`,
  },
  {
    title: '6. Third-Party Links',
    content: `Our articles may contain links to external websites. We are not responsible for the privacy practices or content of those sites. We encourage you to review the privacy policies of any third-party sites you visit.`,
  },
  {
    title: '7. Data Security',
    content: `We implement industry-standard security measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.`,
  },
  {
    title: '8. Children\'s Privacy',
    content: `FinanceFlare is not intended for children under the age of 13. We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, please contact us and we will delete it promptly.`,
  },
  {
    title: '9. Your Rights (GDPR)',
    content: `If you are located in the European Economic Area, you have rights under GDPR including: the right to access your personal data, the right to rectification, the right to erasure ("right to be forgotten"), the right to restrict processing, and the right to data portability. To exercise these rights, contact us at the address below.`,
  },
  {
    title: '10. Changes to This Policy',
    content: `We may update this Privacy Policy from time to time. We will notify you of significant changes by posting the new policy on this page with an updated date. Your continued use of the site after any changes constitutes acceptance of the updated policy.`,
  },
  {
    title: '11. Contact Us',
    content: `If you have questions about this Privacy Policy or how we handle your data, please contact us via our Contact page. We aim to respond to all privacy-related enquiries within 30 days.`,
  },
]

export default function PrivacyPage() {
  return (
    <div className="pt-16 min-h-screen" style={{ background: 'var(--background)' }}>
      <div className="py-16" style={{ background: 'var(--surface)' }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: 'var(--accent)' }}>
            Legal
          </p>
          <h1
            className="text-4xl font-bold mb-3"
            style={{ fontFamily: 'var(--font-playfair)', color: 'var(--text-primary)' }}
          >
            Privacy Policy
          </h1>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Last updated: January 1, 2025
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div
          className="p-6 rounded-2xl border border-[var(--accent)]/30 bg-[var(--accent)]/5 mb-12"
        >
          <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            At FinanceFlare, we take your privacy seriously. This policy explains what data we collect,
            why we collect it, and how we use it. By using our site, you agree to the terms described below.
          </p>
        </div>

        <div className="space-y-10">
          {SECTIONS.map((section) => (
            <section key={section.title}>
              <h2
                className="text-xl font-bold mb-3"
                style={{ color: 'var(--text-primary)', fontFamily: 'var(--font-playfair)' }}
              >
                {section.title}
              </h2>
              <p className="leading-relaxed text-[15px]" style={{ color: 'var(--text-secondary)' }}>
                {section.content}
              </p>
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
