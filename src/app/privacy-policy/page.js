import LegalPageLayout from "@/components/LegalPageLayout";
import {
  FaUserShield,
  FaLock,
  FaFileInvoiceDollar,
  FaUserCheck,
  FaInfoCircle,
  FaCheck,
} from "react-icons/fa";

export const metadata = {
  title: "Privacy Policy - Shuk Tours India",
  description:
    "Read Shuk Tours India's Privacy Policy to understand how we protect your personal information. We do not sell or share user data with third parties and are committed to data security and privacy.",

  keywords: [
    "privacy policy Shuk Tours India",
    "travel company privacy",
    "India tour operator privacy",
    "data protection policy",
    "user information privacy",
    "travel booking privacy",
    "Shuk Tours data security",
    "India tourism privacy policy",
    "personal data protection India",
  ],

  openGraph: {
    title: "Privacy Policy - Shuk Tours India",
    description:
      "Learn about Shuk Tours India's commitment to protecting your privacy. We ensure secure handling of personal information and do not disclose data to unauthorized third parties.",
    url: "https://shuk-tours-india.com/privacy-policy",
    siteName: "Shuk Tours India",
    images: [
      {
        url: "/page-0004.jpg",
        width: 1200,
        height: 630,
        alt: "Privacy Policy Shuk Tours India",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy - Shuk Tours India",
    description:
      "Understand how Shuk Tours India safeguards your personal data. Our privacy policy ensures data protection and secure travel bookings.",
    images: ["/page-0007.jpg"],
  },

  alternates: {
    canonical: "https://shuk-tours-india.com/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  const summaryCards = [
    {
      title: "Zero Data Selling",
      desc: "We strictly never sell, rent, or trade your personal data to ad brokers or marketers.",
      icon: <FaUserShield className="w-4 h-4" />,
      bg: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Bank-Grade Encryption",
      desc: "All transactions and transmissions are secured via TLS 1.3 and PCI-DSS certified gateways.",
      icon: <FaLock className="w-4 h-4" />,
      bg: "bg-blue-50 text-blue-600",
    },
    {
      title: "Booking-Only Use",
      desc: "Information is used solely to issue vouchers, book heritage stays, and coordinate chauffeurs.",
      icon: <FaFileInvoiceDollar className="w-4 h-4" />,
      bg: "bg-amber-50 text-amber-600",
    },
    {
      title: "Full Privacy Control",
      desc: "You retain the right to review, update, or request permanent deletion of your data at any time.",
      icon: <FaUserCheck className="w-4 h-4" />,
      bg: "bg-purple-50 text-purple-600",
    },
  ];

  const sections = [
    {
      id: "overview",
      title: "Introduction & Scope",
      content: (
        <>
          <p>
            Welcome to <strong>Shuk Tours India</strong> (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;).
            Headquartered in Gurugram, Haryana, India, we are committed to upholding the highest
            standards of privacy and data security for our domestic and international voyagers.
          </p>
          <p>
            This Privacy Policy explains how we collect, process, store, and safeguard your personal
            data when you browse our website (<code>shuk-tours-india.com</code>), request custom
            itineraries, or confirm tour package bookings with our destination specialists.
          </p>
          <div className="p-4 rounded-xl bg-orange-50 border border-orange-200/70 text-orange-950 flex items-start gap-3 text-xs sm:text-sm">
            <FaInfoCircle className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
            <div>
              <strong>Key Assurance:</strong> By using our website and travel services, you acknowledge the terms outlined in this policy. We ensure that our practices comply with the Digital Personal Data Protection Act (DPDP Act, India) and international privacy best practices (including GDPR principles).
            </div>
          </div>
        </>
      ),
    },
    {
      id: "information-collected",
      title: "Information We Collect",
      content: (
        <>
          <p>
            We collect only the minimum information necessary to orchestrate your travel arrangements, ensure your safety during transit, and comply with Indian statutory requirements.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
              <h4 className="font-bold text-slate-900 text-sm mb-2">1. Traveler Identification</h4>
              <ul className="text-xs sm:text-sm space-y-1.5 text-stone-600">
                <li>• Full legal name (as printed on passport/Aadhaar)</li>
                <li>• Email address & phone / WhatsApp number</li>
                <li>• Country of residence & nationality</li>
                <li>• Dietary requirements and accessibility needs</li>
              </ul>
            </div>
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
              <h4 className="font-bold text-slate-900 text-sm mb-2">2. Travel & Documentation</h4>
              <ul className="text-xs sm:text-sm space-y-1.5 text-stone-600">
                <li>• Passport number & expiration (for domestic flight/train bookings)</li>
                <li>• Flight arrival and departure schedules</li>
                <li>• Hotel category preferences & room occupancies</li>
                <li>• Emergency family contact numbers</li>
              </ul>
            </div>
          </div>
          <p className="text-xs text-stone-500 mt-2">
            * Note: We do <strong>not</strong> collect sensitive biometric information, political affiliations, or religious beliefs beyond voluntary dietary or temple dress requirements.
          </p>
        </>
      ),
    },
    {
      id: "purpose-of-processing",
      title: "How We Utilize Your Information",
      content: (
        <>
          <p>Your data is processed strictly for legitimate travel-related purposes:</p>
          <ul className="space-y-2 text-stone-700 text-sm">
            <li className="flex items-start gap-2.5">
              <FaCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Fulfilling Reservations:</strong> Generating official booking vouchers, reserving heritage palace hotels, and issuing domestic airline and train tickets.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <FaCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Chauffeur & Airport Coordination:</strong> Providing your private chauffeur with your name and arrival flight number for terminal meet-and-greets.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <FaCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>24/7 Concierge & Safety Dispatch:</strong> Monitoring highway transit, flight delays, and providing real-time assistance during your holiday.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <FaCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Legal & Tax Compliance:</strong> Maintaining GST records, invoices, and foreign tourist verification reports required under Indian law.</span>
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "sharing-disclosure",
      title: "Data Sharing & Third-Party Disclosure",
      content: (
        <>
          <p>
            We maintain an uncompromising <strong>zero-sale policy</strong>. We never sell, rent, or lease your personal information to third-party ad brokers or marketing aggregators.
          </p>
          <p>Information is shared exclusively with verified operational partners strictly to fulfill your itinerary:</p>
          <div className="overflow-x-auto rounded-xl border border-stone-200 mt-3">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-stone-100 text-slate-800 font-bold border-b border-stone-200">
                <tr>
                  <th className="p-3">Partner Category</th>
                  <th className="p-3">Information Shared</th>
                  <th className="p-3">Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 text-stone-600">
                <tr>
                  <td className="p-3 font-semibold text-slate-900">Partnered Hotels & Resorts</td>
                  <td className="p-3">Guest Names, Check-in/out Dates, Room category</td>
                  <td className="p-3">Securing hotel room reservations</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-900">Airlines & IRCTC Railways</td>
                  <td className="p-3">Legal Name, Age, Passport / ID details</td>
                  <td className="p-3">Issuing government-mandated travel tickets</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-900">Licensed Chauffeurs & Guides</td>
                  <td className="p-3">Name, Pickup time, Contact phone</td>
                  <td className="p-3">Punctual airport & sightseeing pickups</td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-900">Payment Gateway (Razorpay)</td>
                  <td className="p-3">Invoice Amount, Tokenized Payment Details</td>
                  <td className="p-3">Secure, encrypted payment settlement</td>
                </tr>
              </tbody>
            </table>
          </div>
        </>
      ),
    },
    {
      id: "payment-security",
      title: "Payment Security & Financial Integrity",
      content: (
        <>
          <p>
            Financial safety is paramount. All online card, UPI, and net-banking transactions are processed through <strong>Razorpay</strong>, an RBI-licensed, PCI-DSS Level 1 compliant payment gateway.
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-stone-700 text-sm">
            <li>We do <strong>not</strong> store your credit card numbers, CVVs, or online banking passwords on our servers.</li>
            <li>All checkout transmissions utilize end-to-end 256-bit TLS (Transport Layer Security) encryption.</li>
            <li>Automated digital invoices and payment confirmation tokens are dispatched immediately upon payment authorization.</li>
          </ul>
        </>
      ),
    },
    {
      id: "cookies-tracking",
      title: "Cookies & Anonymous Analytics",
      content: (
        <>
          <p>
            Our website uses minimal, non-intrusive cookies to ensure smooth navigation, remember your package browsing preferences, and analyze anonymized traffic performance.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
            <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200">
              <strong className="text-slate-900 text-sm block mb-1">Essential Functional Cookies</strong>
              <p className="text-xs text-stone-600">Necessary for search filters, session integrity, and responsive layout preferences. These do not track personal identities.</p>
            </div>
            <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200">
              <strong className="text-slate-900 text-sm block mb-1">Anonymized Performance Analytics</strong>
              <p className="text-xs text-stone-600">Helps us understand which tour circuits are popular so we can optimize loading speed and server capacity.</p>
            </div>
          </div>
          <p className="text-xs text-stone-500 mt-2">
            You may disable cookies at any time via your browser settings without restricting your ability to explore our tour packages.
          </p>
        </>
      ),
    },
    {
      id: "data-retention",
      title: "Data Retention & Archival Policy",
      content: (
        <>
          <p>
            We retain your personal booking records only for as long as is strictly required to provide our tour services and satisfy statutory tax and auditing mandates under Indian law:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-stone-700 text-sm">
            <li><strong>Completed Tour Records:</strong> Invoices, vouchers, and GST tax filings are retained for 7 years as mandated by the Income Tax Department of India.</li>
            <li><strong>General Inquiries:</strong> Unconfirmed travel inquiries and message drafts are automatically purged after 12 months.</li>
            <li><strong>Passport Copies:</strong> Copies gathered for flight or restricted area permits are safely expunged from operational drives within 30 days of tour completion.</li>
          </ul>
        </>
      ),
    },
    {
      id: "your-rights",
      title: "Your Rights & Data Portability",
      content: (
        <>
          <p>No matter where you reside globally, you have comprehensive rights over your personal data:</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
            <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200">
              <span className="font-bold text-slate-900 text-sm block">Right to Access & Inspection</span>
              <p className="text-xs text-stone-600 mt-1">Request a complete copy of the personal information we currently hold on file for your bookings.</p>
            </div>
            <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200">
              <span className="font-bold text-slate-900 text-sm block">Right to Rectification</span>
              <p className="text-xs text-stone-600 mt-1">Correct or update any misspelled names, passport numbers, or dietary notes at any time prior to departure.</p>
            </div>
            <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200">
              <span className="font-bold text-slate-900 text-sm block">Right to Erasure (To Be Forgotten)</span>
              <p className="text-xs text-stone-600 mt-1">Request permanent deletion of your inquiry and contact history, subject to statutory tax record requirements.</p>
            </div>
            <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200">
              <span className="font-bold text-slate-900 text-sm block">Right to Withdraw Consent</span>
              <p className="text-xs text-stone-600 mt-1">Opt out of future promotional travel newsletters or seasonal holiday greetings with a single click.</p>
            </div>
          </div>
        </>
      ),
    },
    {
      id: "contact-officer",
      title: "Grievance Officer & Inquiries",
      content: (
        <>
          <p>
            If you have questions regarding this Privacy Policy, wish to exercise any of your data rights, or have a grievance concerning data handling, please contact our designated Grievance Officer:
          </p>
          <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200 text-sm space-y-1.5 mt-3">
            <div className="font-bold text-slate-900 text-base">Data Protection & Privacy Desk</div>
            <div><strong>Company:</strong> Shuk Tours India</div>
            <div><strong>Address:</strong> Rajendra Park, Gurugram, Haryana 122001, India</div>
            <div><strong>Phone:</strong> +91 98712 11186</div>
            <div><strong>Email:</strong> shuk.toursindia@gmail.com</div>
            <div><strong>Response Time:</strong> Within 48 business hours</div>
          </div>
        </>
      ),
    },
  ];

  return (
    <LegalPageLayout
      title="Privacy Policy"
      tagline="Your trust and personal security are foundational to everything we do. Learn how we safeguard your information."
      lastUpdated="October 2026"
      version="3.2 (Comprehensive Edition)"
      badgeText="Data Privacy & Protection Charter"
      badgeIcon={<FaUserShield className="w-4 h-4" />}
      breadcrumbLabel="Privacy Policy"
      summaryCards={summaryCards}
      sections={sections}
    />
  );
}
