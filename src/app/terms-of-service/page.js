import LegalPageLayout from "@/components/LegalPageLayout";
import {
  FaFileContract,
  FaReceipt,
  FaBalanceScale,
  FaPlaneArrival,
  FaInfoCircle,
  FaExclamationTriangle,
  FaCheck,
} from "react-icons/fa";

export const metadata = {
  title: "Terms of Service - Shuk Tours India",
  description:
    "Read Shuk Tours India's Terms of Service to understand the rules and guidelines for using our travel booking services. Learn about user responsibilities, booking policies, tiered cancellation fees, and service limitations.",
  keywords: [
    "terms of service Shuk Tours India",
    "travel booking terms",
    "India tour operator terms",
    "booking conditions",
    "travel service agreement",
    "user responsibilities",
    "Shuk Tours terms and conditions",
    "India tourism terms",
    "travel booking policies",
  ],
  openGraph: {
    title: "Terms of Service - Shuk Tours India",
    description:
      "Understand the terms and conditions for using Shuk Tours India's travel booking services. Learn about booking policies, user responsibilities, and service guidelines.",
    url: "https://shuk-tours-india.com/terms-of-service",
    siteName: "Shuk Tours India",
    images: [
      {
        url: "/page-0004.jpg",
        width: 1200,
        height: 630,
        alt: "Terms of Service Shuk Tours India",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Service - Shuk Tours India",
    description:
      "Review the terms and conditions for booking travel services with Shuk Tours India. Understand your rights and responsibilities.",
    images: ["/page-0007.jpg"],
  },
  alternates: {
    canonical: "https://shuk-tours-india.com/terms-of-service",
  },
};

export default function TermsOfServicePage() {
  const summaryCards = [
    {
      title: "Transparent Pricing",
      desc: "Itemized invoices with no hidden surcharges or forced shopping commissions.",
      icon: <FaReceipt className="w-4 h-4" />,
      bg: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Clear Cancellation Tiers",
      desc: "Predictable, tiered refund matrix based on notice days prior to departure.",
      icon: <FaFileContract className="w-4 h-4" />,
      bg: "bg-amber-50 text-amber-600",
    },
    {
      title: "Insured Fleets & Stays",
      desc: "All vehicles carry full commercial passenger insurance with verified chauffeurs.",
      icon: <FaPlaneArrival className="w-4 h-4" />,
      bg: "bg-blue-50 text-blue-600",
    },
    {
      title: "Gurugram Jurisdiction",
      desc: "Governed under the laws of India, with transparent dispute resolution.",
      icon: <FaBalanceScale className="w-4 h-4" />,
      bg: "bg-purple-50 text-purple-600",
    },
  ];

  const sections = [
    {
      id: "acceptance",
      title: "Acceptance of Agreement",
      content: (
        <>
          <p>
            Welcome to <strong>Shuk Tours India</strong>. These Terms of Service (&quot;Terms,&quot; &quot;Agreement&quot;)
            constitute a legally binding contract between you (&quot;Traveler,&quot; &quot;Client,&quot; or &quot;User&quot;)
            and <strong>Shuk Tours India</strong>, having its principal operations office at Rajendra Park, Gurugram 122001, Haryana, India.
          </p>
          <p>
            By accessing our website (<code>shuk-tours-india.com</code>), submitting a booking request,
            paying an advance deposit, or participating in any tour package orchestrated by us, you confirm
            that you have read, understood, and agree to be bound by these Terms in their entirety.
          </p>
          <div className="p-4 rounded-xl bg-orange-50 border border-orange-200/70 text-orange-950 flex items-start gap-3 text-xs sm:text-sm">
            <FaInfoCircle className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
            <div>
              <strong>Important Notice:</strong> If you are booking on behalf of family members, travel companions, or a group, you confirm that you possess the legal authority to accept these Terms on behalf of each participating individual.
            </div>
          </div>
        </>
      ),
    },
    {
      id: "scope-of-services",
      title: "Scope of Services & Travel Operations",
      content: (
        <>
          <p>
            Shuk Tours India acts as a premier boutique destination management company (DMC) and licensed tour operator specializing in:
          </p>
          <ul className="space-y-1.5 text-stone-700 text-sm">
            <li className="flex items-start gap-2">
              <FaCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Tailor-made and fixed private tour packages across India</span>
            </li>
            <li className="flex items-start gap-2">
              <FaCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Chauffeur-driven private luxury sedans, SUVs, and executive tempo travelers</span>
            </li>
            <li className="flex items-start gap-2">
              <FaCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Hotel reservations, heritage palace stays, and eco-retreat bookings</span>
            </li>
            <li className="flex items-start gap-2">
              <FaCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Government-certified multilingual local guides and monument escort services</span>
            </li>
            <li className="flex items-start gap-2">
              <FaCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>Domestic flight and Indian Railways (IRCTC) ticket coordination</span>
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "booking-payments",
      title: "Booking, Invoicing & Payment Terms",
      content: (
        <>
          <p>
            To confirm a private tour reservation, the following payment schedules apply unless an alternative formal written arrangement is confirmed by our operations desk:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
              <span className="font-bold text-slate-900 text-sm block mb-1">Advance Deposit</span>
              <p className="text-xs text-stone-600 leading-relaxed">
                A non-refundable advance deposit of <strong>25% to 50%</strong> of the total package quote is required at the time of reservation to secure hotel allotments, domestic flight seats, and chauffeur scheduling.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
              <span className="font-bold text-slate-900 text-sm block mb-1">Balance Settlement</span>
              <p className="text-xs text-stone-600 leading-relaxed">
                The remaining balance must be cleared at least <strong>15 days prior to arrival</strong>, or upon arrival in Delhi NCR prior to departure for the first excursion, as specified on your official booking invoice.
              </p>
            </div>
          </div>
          <p className="text-xs text-stone-500 mt-2">
            All prices are quoted in Indian Rupees (INR) or converted to major foreign currencies (USD, EUR, GBP) using transparent daily bank exchange rates. All payments via credit card or international wire are subject to applicable bank processing surcharges.
          </p>
        </>
      ),
    },
    {
      id: "cancellation-matrix",
      title: "Tiered Cancellation, Amendment & Refund Matrix",
      content: (
        <>
          <p>
            We recognize that unforeseen personal circumstances, flight disruptions, or emergencies can alter travel plans. Because we commit funds in advance to secure heritage properties, trains, and chauffeurs, all cancellations must be submitted in writing via email to <code>shuk.toursindia@gmail.com</code>.
          </p>
          <p className="font-semibold text-slate-900 text-sm mt-3">
            Standard Cancellation Fee Schedule:
          </p>

          <div className="mt-3 overflow-hidden rounded-2xl border border-stone-200 shadow-xs">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-900 text-white font-bold">
                <tr>
                  <th className="p-3 sm:p-4">Notice Received Prior to Tour Start</th>
                  <th className="p-3 sm:p-4">Cancellation Retention Fee</th>
                  <th className="p-3 sm:p-4">Refund Amount Eligible</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 bg-white text-stone-700">
                <tr className="hover:bg-stone-50">
                  <td className="p-3 sm:p-4 font-semibold text-slate-900 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                    30+ Days Prior
                  </td>
                  <td className="p-3 sm:p-4 text-amber-700 font-bold">10% of Total Cost</td>
                  <td className="p-3 sm:p-4 text-emerald-700 font-bold">90% Refunded</td>
                </tr>
                <tr className="hover:bg-stone-50">
                  <td className="p-3 sm:p-4 font-semibold text-slate-900 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                    29 to 20 Days Prior
                  </td>
                  <td className="p-3 sm:p-4 text-amber-700 font-bold">30% of Total Cost</td>
                  <td className="p-3 sm:p-4 text-slate-800 font-semibold">70% Refunded</td>
                </tr>
                <tr className="hover:bg-stone-50">
                  <td className="p-3 sm:p-4 font-semibold text-slate-900 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                    19 to 11 Days Prior
                  </td>
                  <td className="p-3 sm:p-4 text-rose-700 font-bold">60% of Total Cost</td>
                  <td className="p-3 sm:p-4 text-slate-800 font-semibold">40% Refunded</td>
                </tr>
                <tr className="hover:bg-stone-50 bg-rose-50/40">
                  <td className="p-3 sm:p-4 font-semibold text-rose-900 flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    10 to 0 Days or No-Show
                  </td>
                  <td className="p-3 sm:p-4 text-rose-800 font-bold">100% of Total Cost</td>
                  <td className="p-3 sm:p-4 text-rose-800 font-bold">0% (Non-Refundable)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-4 p-4 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-600 space-y-1">
            <p>• <strong>Non-Refundable Inclusions:</strong> Certain special items, including non-refundable luxury train tickets (Palace on Wheels), domestic flight tickets, and festival peak-season hotel supplements (Pushkar Fair, Diwali, New Year), are subject to 100% cancellation penalties regardless of date.</p>
            <p>• <strong>Refund Processing Timeline:</strong> Approved refunds will be credited back via the original payment method within 7 to 10 business banking days.</p>
          </div>
        </>
      ),
    },
    {
      id: "traveler-obligations",
      title: "Traveler Responsibilities & Documentation",
      content: (
        <>
          <p>
            Each traveler is solely responsible for ensuring they possess all requisite legal credentials before embarking on their journey:
          </p>
          <ul className="list-disc list-inside space-y-2 text-stone-700 text-sm">
            <li><strong>Passport & Visa Validity:</strong> International visitors must possess a passport valid for at least 6 months beyond the date of departure from India and a valid Indian e-Tourist Visa or regular consular visa.</li>
            <li><strong>Permits for Restricted Regions:</strong> Certain frontier areas (such as Ladakh, Sikkim, or parts of the Northeast) require Protected Area Permits (PAP/RAP). We will assist in coordinating permits provided passport scans are provided on schedule.</li>
            <li><strong>Comprehensive Travel Insurance:</strong> We strongly mandate that all guests obtain comprehensive international travel and medical evacuation insurance prior to departure.</li>
            <li><strong>Health & Vaccinations:</strong> Guests are responsible for consulting their personal physician regarding routine immunizations and bringing adequate supplies of personal prescription medications.</li>
          </ul>
        </>
      ),
    },
    {
      id: "itinerary-modifications",
      title: "Itinerary Adjustments & Force Majeure",
      content: (
        <>
          <p>
            While Shuk Tours India makes every effort to execute confirmed itineraries exactly as scheduled, the nature of overland travel in India may occasionally require operational adjustments:
          </p>
          <div className="space-y-3 mt-3">
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
              <h4 className="font-bold text-slate-900 text-sm mb-1">Route & Schedule Flexibility</h4>
              <p className="text-xs text-stone-600">
                Monument maintenance schedules, VIP dignitary road closures, heavy monsoon rains, or airline schedule shifts may necessitate routing adjustments. Our destination management team will substitute equivalent or superior experiences whenever viable.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
              <h4 className="font-bold text-slate-900 text-sm mb-1">Force Majeure Events</h4>
              <p className="text-xs text-stone-600">
                Shuk Tours India shall not be held liable for failure or delay in executing tour obligations arising from acts of God, civil unrest, strikes, government decrees, extreme weather disasters, or pandemic restrictions beyond reasonable human control.
              </p>
            </div>
          </div>
        </>
      ),
    },
    {
      id: "liability-limitations",
      title: "Limitations of Liability & Disclaimers",
      content: (
        <>
          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 flex items-start gap-3 text-xs sm:text-sm mb-3">
            <FaExclamationTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong>Limitation Cap:</strong> To the maximum extent permitted by applicable Indian law, Shuk Tours India&apos;s cumulative financial liability for any claim arising out of a booked package shall not exceed the actual amount paid by the client to Shuk Tours India for the specific disputed itinerary.
            </div>
          </div>
          <p className="text-sm text-stone-700">
            Shuk Tours India acts solely as an independent travel operator. We are not responsible for the independent acts, negligence, or omissions of third-party airlines, state railways, or independent safari contractors, nor for any loss of personal jewelry, luggage, or valuables left unattended in vehicles or hotel rooms.
          </p>
        </>
      ),
    },
    {
      id: "code-of-conduct",
      title: "Guest Conduct & Cultural Respect",
      content: (
        <>
          <p>
            India is a land of profound spiritual reverence and historic traditions. We ask our guests to uphold mutual respect and cultural decorum throughout their journey:
          </p>
          <ul className="list-disc list-inside space-y-1.5 text-stone-700 text-sm">
            <li>Observing modest dress codes when visiting holy temples, mosques, and gurudwaras (covering shoulders and knees, removing shoes).</li>
            <li>Treating chauffeurs, hotel personnel, and local guides with dignity and courtesy.</li>
            <li>Refraining from unlawful drug possession, disorderly conduct, or any acts violating Indian criminal or forestry statutes.</li>
          </ul>
          <p className="text-xs text-stone-500 mt-2">
            Shuk Tours India reserves the right to terminate tour services without refund for any traveler whose behavior poses an immediate hazard to other travelers, chauffeurs, or the public.
          </p>
        </>
      ),
    },
    {
      id: "governing-law",
      title: "Governing Law & Dispute Resolution",
      content: (
        <>
          <p>
            These Terms of Service and any contractual disputes arising between the traveler and Shuk Tours India shall be governed by, construed, and enforced in accordance with the substantive laws of the <strong>Republic of India</strong>.
          </p>
          <p>
            Both parties agree that in the event of any grievance or dispute, amicable mutual consultation shall be attempted first. If unresolved, the exclusive jurisdiction and venue for any legal action or arbitration shall reside solely with the competent courts located in <strong>Gurugram, Haryana, India</strong>.
          </p>
        </>
      ),
    },
    {
      id: "contact-service",
      title: "Legal Correspondence & Official Notices",
      content: (
        <>
          <p>
            Official notifications, contract amendments, or legal correspondence regarding these Terms must be dispatched to:
          </p>
          <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200 text-sm space-y-1.5 mt-3">
            <div className="font-bold text-slate-900 text-base">Shuk Tours India — Legal & Guest Relations</div>
            <div><strong>Registered Address:</strong> Rajendra Park, Gurugram, Haryana 122001, India</div>
            <div><strong>Telephone:</strong> +91 98712 11186</div>
            <div><strong>Official Email:</strong> shuk.toursindia@gmail.com</div>
          </div>
        </>
      ),
    },
  ];

  return (
    <LegalPageLayout
      title="Terms of Service"
      tagline="Transparent guidelines, booking conditions, and traveler protections designed to ensure a seamless holiday across India."
      lastUpdated="October 2026"
      version="2.4 (Comprehensive Edition)"
      badgeText="Client Travel Agreement & Conditions"
      badgeIcon={<FaFileContract className="w-4 h-4" />}
      breadcrumbLabel="Terms of Service"
      summaryCards={summaryCards}
      sections={sections}
    />
  );
}
