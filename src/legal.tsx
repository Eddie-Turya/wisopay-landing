import { Link } from 'react-router-dom'

const UPDATED = '10 December 2026'
const MAIL = 'support@wisopay.io'

type Section = { title: string; body: (string | string[])[] }

function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: Section[] }) {
  return (
    <main className="legal">
      <div className="container legal__inner">
        <h1 className="legal__title">{title}</h1>
        <p className="legal__meta">Last updated {UPDATED}</p>
        <p className="legal__lead">{intro}</p>
        {sections.map((s, i) => (
          <section key={s.title} className="legal__section">
            <h2>{i + 1}. {s.title}</h2>
            {s.body.map((b, j) =>
              Array.isArray(b) ? (
                <ul key={j}>{b.map(li => <li key={li}>{li}</li>)}</ul>
              ) : (
                <p key={j}>{b}</p>
              ),
            )}
          </section>
        ))}
        <p className="legal__foot">
          Questions? Email <a href={`mailto:${MAIL}`}>{MAIL}</a> or see our <Link to="/contact">contact page</Link>.
        </p>
      </div>
    </main>
  )
}

export function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="WisoPay (“we”, “us”) provides mobile money and card payment services to merchants, through our website, merchant portal, API and mobile app. This policy explains what personal data we collect, why, and the choices you have."
      sections={[
        {
          title: 'Who we are',
          body: [
            `WisoPay is the controller of the personal data described here. You can reach us at ${MAIL}.`,
          ],
        },
        {
          title: 'Data we collect',
          body: [
            'From merchants and their team members:',
            [
              'Name, phone number, email address and business name.',
              'Identity and business details used for verification, such as national ID (NIDA) number and TIN certificate.',
              'Bank or mobile money details you save as a payout destination.',
              'Sign-in data such as your PIN or password (stored hashed, never in plain text) and one-time codes.',
              'Your phone’s push notification token, so we can send you payment alerts.',
            ],
            'From people who pay a merchant:',
            [
              'Mobile phone number, name where provided, amount, currency, payment reference and status.',
              'Card payments are processed by our payment partners; we do not store full card numbers.',
            ],
            'Automatically: device type, app version, IP address and basic usage and error data, and website analytics if you accept cookies.',
          ],
        },
        {
          title: 'How we use data',
          body: [
            [
              'To process payments, settlements, refunds and withdrawals.',
              'To verify merchants, prevent fraud and meet anti-money-laundering and other legal duties.',
              'To send payment confirmations, receipts, alerts and service messages by SMS, email and push notification.',
              'To provide support, keep our systems secure and improve the service.',
            ],
          ],
        },
        {
          title: 'Who we share data with',
          body: [
            'We do not sell personal data. We share it only with:',
            [
              'Mobile money operators, banks, card networks and payment partners, to complete transactions.',
              'The merchant you paid, who sees the payment details for that transaction.',
              'Service providers that help us run WisoPay (hosting, SMS, email, push notifications, analytics), under confidentiality obligations.',
              'Regulators, courts and law enforcement where the law requires it.',
            ],
          ],
        },
        {
          title: 'Where data is stored and how long',
          body: [
            'Data is stored on secured servers and may be processed in countries other than where you live, with appropriate safeguards. We keep payment and verification records for as long as needed to provide the service and to meet legal and accounting requirements, then delete or anonymise them.',
          ],
        },
        {
          title: 'Security',
          body: [
            'We use encryption in transit, hashed credentials, access controls and monitoring. No system is completely secure, so please keep your PIN and password private and tell us at once if you think your account has been misused.',
          ],
        },
        {
          title: 'Your rights',
          body: [
            `You may ask to access, correct or delete your personal data, object to or restrict some uses, or withdraw consent, subject to legal retention duties. Email ${MAIL}. You can also complain to the data protection authority in your country.`,
            'Merchants can delete their account from the mobile app; some records must be kept for legal reasons.',
          ],
        },
        {
          title: 'Cookies',
          body: [
            'Our website uses essential cookies and, only if you accept, analytics cookies. You can change your choice by clearing this site’s data in your browser.',
          ],
        },
        {
          title: 'Children',
          body: ['WisoPay is not intended for anyone under 18, and we do not knowingly collect their data.'],
        },
        {
          title: 'Changes',
          body: ['We may update this policy. The date at the top shows the latest version, and we will tell merchants about important changes.'],
        },
      ]}
    />
  )
}

export function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro="These terms govern your use of WisoPay’s website, merchant portal, API and mobile app. By creating an account or using WisoPay you agree to them."
      sections={[
        {
          title: 'The service',
          body: [
            'WisoPay lets merchants accept mobile money and card payments and receive settlements. Availability of countries, networks and payment methods may change, and some (such as Kenya, Uganda and DR Congo) may be in early access and need our approval for your account.',
          ],
        },
        {
          title: 'Your account',
          body: [
            [
              'You must be 18 or older and legally able to run your business.',
              'Give accurate information and complete verification when we ask.',
              'Keep your PIN, password and API keys secret. You are responsible for activity under your account.',
            ],
          ],
        },
        {
          title: 'Acceptable use',
          body: [
            'You may not use WisoPay for illegal activity, fraud, money laundering, prohibited or restricted goods and services, or to harm others or our systems. We may refuse, hold or reverse transactions and suspend accounts we reasonably believe break these terms or the law.',
          ],
        },
        {
          title: 'Fees',
          body: [
            'Our fees are shown on the pricing page and in your portal, and may differ by country, currency and payment method. Fees are deducted from payments before settlement. We will give notice before fee changes take effect.',
          ],
        },
        {
          title: 'Settlements, refunds and withdrawals',
          body: [
            'Settlements and withdrawals depend on partner networks and on our verification and risk checks, and may be delayed or held when required. Merchants are responsible for refunds to their customers and for disputes about their goods and services.',
          ],
        },
        {
          title: 'Availability and liability',
          body: [
            'We work to keep WisoPay available but do not promise it will be uninterrupted or error-free, as it depends on third-party networks. To the extent the law allows, WisoPay is not liable for indirect or consequential losses, and our total liability is limited to the fees you paid us in the three months before the claim.',
          ],
        },
        {
          title: 'Ending the service',
          body: [
            'You may close your account at any time. We may suspend or end your access if you break these terms or the law. Money owed to either side stays payable after closure.',
          ],
        },
        {
          title: 'Privacy',
          body: ['How we handle personal data is described in our Privacy Policy.'],
        },
        {
          title: 'Changes and governing law',
          body: [
            'We may update these terms and will tell you about important changes; continuing to use WisoPay means you accept them. These terms are governed by the laws of the United Republic of Tanzania.',
          ],
        },
      ]}
    />
  )
}
