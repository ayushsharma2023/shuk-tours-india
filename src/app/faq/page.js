import Breadcrumb from "@/components/Breadcrumb";
import FaqClient from "./FaqClient";
import { FaQuestionCircle, FaStar, FaShieldAlt, FaCarSide } from "react-icons/fa";

export const metadata = {
  title: "FAQ - Frequently Asked Questions | Shuk Tours India",
  description:
    "Find answers to common questions about Shuk Tours India, including private chauffeur tours, custom packages, cancellation policies, solo traveler safety, visas, and best travel seasons.",

  keywords: [
    "FAQ Shuk Tours India",
    "travel company FAQ",
    "India tour FAQ",
    "tour booking questions",
    "customized tour packages FAQ",
    "cancellation policy India tours",
    "solo traveler tours India",
    "Shuk Tours India questions",
    "India travel guide FAQ",
    "tour operator FAQ India",
  ],

  openGraph: {
    title: "FAQ - Frequently Asked Questions | Shuk Tours India",
    description:
      "Get clear answers to your questions about booking private tours with Shuk Tours India, from custom itineraries to cancellation policies and solo travel safety.",
    url: "https://shuk-tours-india.com/faq",
    siteName: "Shuk Tours India",
    images: [
      {
        url: "/page-0004.jpg",
        width: 1200,
        height: 630,
        alt: "FAQ Shuk Tours India",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "FAQ - Frequently Asked Questions | Shuk Tours India",
    description:
      "Browse our comprehensive FAQ for answers on Shuk Tours India's services, booking process, safety, and policies.",
    images: ["/page-0007.jpg"],
  },

  alternates: {
    canonical: "https://shuk-tours-india.com/faq",
  },
};

export default function FAQPage() {
  const categories = [
    { id: "all", label: "All Questions" },
    { id: "booking", label: "Booking & Customization" },
    { id: "logistics", label: "Chauffeur & Logistics" },
    { id: "safety", label: "Safety, Visas & Solo Travel" },
    { id: "payments", label: "Payments & Cancellations" },
    { id: "destinations", label: "Hotels & Best Season" },
  ];

  const allFaqs = [
    {
      id: "what-is-shuk-tours",
      category: "booking",
      categoryLabel: "Booking & Customization",
      tags: ["about", "experience", "reputation", "company"],
      question: "What is Shuk Tours India?",
      answer:
        "Shuk Tours India is a premier, government-recognized boutique travel operator headquartered in Gurugram, India. Founded in 2020, we specialize in tailor-made, private chauffeur-driven itineraries across India—from the Golden Triangle (Delhi, Agra, Jaipur) and Royal Rajasthan heritage circuits to the spiritual ghats of Varanasi and serene backwaters of Kerala. We focus on authentic storytelling, spotless luxury transport, and personalized 24/7 guest care.",
      highlights: ["Headquartered in Gurugram", "Founded 2020", "Private Chauffeur Fleets", "4.9★ Tripadvisor Rating"],
    },
    {
      id: "how-to-book",
      category: "booking",
      categoryLabel: "Booking & Customization",
      tags: ["booking", "reserve", "how to book", "inquiry"],
      question: "How can I book a tour with Shuk Tours India?",
      answer:
        "Booking is smooth and transparent. You can submit an inquiry via our website form, reach out via WhatsApp at +91 98712 11186, or email us at shuk.toursindia@gmail.com. A dedicated destination architect will discuss your travel dates, preferred pace, and accommodation preferences. Once you approve your customized itinerary, a secure booking invoice is issued with an advance deposit to confirm all arrangements.",
      highlights: ["Initial response within 2 hours", "Transparent quotes", "Advance deposit confirmation"],
    },
    {
      id: "customized-packages",
      category: "booking",
      categoryLabel: "Booking & Customization",
      tags: ["custom", "tailor-made", "flexible", "itinerary"],
      question: "Can tour packages be completely customized?",
      answer:
        "Yes, 100% of our tours can be tailored to your exact rhythm. Whether you are passionate about ancient architecture, culinary street food walks, tiger safaris in Ranthambore, luxury Ayurvedic retreats in Kerala, or traveling with elderly parents, we can adjust durations, add extra nights, upgrade to 5-star heritage palaces, or add special private excursions.",
      highlights: ["100% Bespoke pacing", "Heritage hotel upgrades", "Private monument guides"],
    },
    {
      id: "group-sizes",
      category: "booking",
      categoryLabel: "Booking & Customization",
      tags: ["group size", "private tour", "family", "couples"],
      question: "What are your typical group sizes?",
      answer:
        "The majority of our journeys are completely private tours for solo adventurers, couples, families, and intimate friend groups (typically 2 to 6 travelers). However, we also cater to extended family reunions, cultural delegations, and photography groups of 10 to 25 participants using executive luxury coaches and tempo travelers.",
      highlights: ["Private departures anytime", "No joining random tour buses", "Private vehicle dedicated solely to you"],
    },
    {
      id: "tour-duration",
      category: "booking",
      categoryLabel: "Booking & Customization",
      tags: ["duration", "length", "how long", "golden triangle"],
      question: "How long are your typical tour packages?",
      answer:
        "We craft itineraries ranging from short 3 to 4-day Golden Triangle express getaways to comprehensive 14 to 21-day grand explorations encompassing North & South India. Popular durations include 6–7 days for Delhi, Agra & Jaipur, 10–12 days for Rajasthan Forts & Palaces, and 8–10 days for Kerala Backwaters & Tea Hills.",
      highlights: ["3–4 day express circuits", "7–10 day signature tours", "14–21 day multi-state journeys"],
    },
    {
      id: "transportation-chauffeur",
      category: "logistics",
      categoryLabel: "Chauffeur & Logistics",
      tags: ["transport", "car", "driver", "chauffeur", "fleet", "suv"],
      question: "How do you handle transportation and chauffeur services?",
      answer:
        "All overland transit is operated with our fleet of modern, air-conditioned, commercially licensed, and sanitized vehicles (Toyota Innova Crysta, Fortuner, luxury sedans, and executive Tempo Travelers). Our chauffeurs are background-verified, courteous, experienced on Indian national highways, and speak conversational English to ensure total ease and relaxation throughout your journey.",
      highlights: ["Late-model AC vehicles", "English-speaking drivers", "Toll, fuel, and highway taxes included"],
    },
    {
      id: "airport-pickups",
      category: "logistics",
      categoryLabel: "Chauffeur & Logistics",
      tags: ["airport", "delhi", "pickup", "flight", "midnight"],
      question: "Do you provide airport pickups in Delhi (DEL) at late hours or midnight?",
      answer:
        "Yes, absolutely. Over 80% of long-haul international flights into Delhi land between 10:00 PM and 4:00 AM. Our operations dispatch team monitors your flight in real time. Your chauffeur will be waiting inside the airport terminal exit with a personalized Shuk Tours nameboard to assist with your luggage and transport you safely to your hotel.",
      highlights: ["Live flight tracking", "Meet & greet with nameboard", "24/7 midnight arrivals accommodated"],
    },
    {
      id: "package-inclusions",
      category: "logistics",
      categoryLabel: "Chauffeur & Logistics",
      tags: ["included", "inclusions", "cost", "meals", "tickets"],
      question: "What is typically included in your tour packages?",
      answer:
        "Our comprehensive packages generally include: premium accommodation with daily breakfast, private AC vehicle with dedicated chauffeur for all intercity transfers and local sightseeing, government-approved multilingual monument guides, packaged mineral water bottles in vehicles, airport transfers, toll taxes, parking fees, and state border permits. Optional inclusions include monument entrance tickets and domestic flight/train bookings.",
      highlights: ["Daily breakfast included", "All highway tolls & fuel included", "Dedicated private guide in each city"],
    },
    {
      id: "accommodations-hotels",
      category: "destinations",
      categoryLabel: "Hotels & Best Season",
      tags: ["hotels", "accommodation", "resort", "heritage", "palace"],
      question: "What type of accommodation and hotels do you provide?",
      answer:
        "We partner exclusively with verified properties that meet strict standards for hygiene, hospitality, and comfort. Depending on your chosen tier, options range from 4-star boutique hotels and authentic heritage havelis (restored ancestral mansions) to world-renowned 5-star palace hotels (such as Taj, Oberoi, and ITC properties). We inspect and review guest feedback for all hotels continuously.",
      highlights: ["Handpicked heritage stays", "4-star & 5-star palace tiers", "Verified cleanliness & comfort"],
    },
    {
      id: "solo-travelers",
      category: "safety",
      categoryLabel: "Safety, Visas & Solo Travel",
      tags: ["solo", "female", "women", "safety", "single"],
      question: "Are your tours suitable and safe for solo travelers (including solo female travelers)?",
      answer:
        "Yes, wholeheartedly. We host many solo travelers from around the world each year. With Shuk Tours India, you have a verified, trusted personal chauffeur with you from arrival to departure, certified guides at monument sites, and 24/7 emergency dispatch support from our Gurugram control center. We ensure female-friendly hotels, vetted room allocations, and constant connectivity.",
      highlights: ["Dedicated verified driver", "24/7 dispatch check-ins", "Trusted by international solo voyagers"],
    },
    {
      id: "safety-measures",
      category: "safety",
      categoryLabel: "Safety, Visas & Solo Travel",
      tags: ["safety", "gps", "emergency", "health", "first aid"],
      question: "What safety measures and driver checks do you have in place?",
      answer:
        "All our fleet vehicles undergo routine multi-point mechanical audits, carry comprehensive commercial passenger insurance, and are equipped with GPS tracking and first-aid kits. Drivers undergo rigorous background screening, road tests, and passenger hospitality training. Furthermore, our senior management team maintains live contact with travelers via WhatsApp throughout the tour.",
      highlights: ["GPS-tracked vehicles", "Commercial passenger insurance", "Background-verified drivers"],
    },
    {
      id: "visa-requirements",
      category: "safety",
      categoryLabel: "Safety, Visas & Solo Travel",
      tags: ["visa", "e-visa", "passport", "entry", "immigration"],
      question: "Do I need a visa to travel to India?",
      answer:
        "Yes, most foreign nationals require a valid visa and a passport with at least 6 months validity. The Indian government offers a very convenient electronic tourist visa (e-Visa) for citizens of over 160 nations (including USA, UK, Canada, Australia, EU, and Japan). It can be applied for online within a few weeks of travel. We are glad to provide official hotel vouchers and itinerary confirmations to assist your visa application.",
      highlights: ["Online e-Tourist Visa available", "Requires 6 months passport validity", "We provide hotel booking vouchers"],
    },
    {
      id: "travel-insurance",
      category: "safety",
      categoryLabel: "Safety, Visas & Solo Travel",
      tags: ["insurance", "medical", "coverage", "emergency"],
      question: "Do you provide travel insurance?",
      answer:
        "While vehicle passenger liability insurance is included during transit in our vehicles, comprehensive personal travel insurance is not directly issued by tour operators. We strongly recommend that all international guests purchase an international travel insurance policy covering medical care, emergency evacuation, trip interruption, and baggage loss prior to departing their home country.",
      highlights: ["Transit passenger liability included", "Comprehensive travel insurance advised"],
    },
    {
      id: "payment-methods",
      category: "payments",
      categoryLabel: "Payments & Cancellations",
      tags: ["payment", "credit card", "razorpay", "upi", "bank transfer"],
      question: "What payment methods do you accept?",
      answer:
        "We offer multiple secure payment options: all major International and Domestic Credit/Debit Cards (Visa, MasterCard, American Express) processed through our RBI-licensed, 256-bit encrypted gateway (Razorpay), direct bank wire transfers (NEFT/RTGS/SWIFT), and UPI for domestic travelers. Transparent digital invoices are issued immediately upon transaction approval.",
      highlights: ["PCI-DSS Level 1 Razorpay gateway", "Visa, MasterCard, Amex", "Direct wire transfer option"],
    },
    {
      id: "cancellation-policy",
      category: "payments",
      categoryLabel: "Payments & Cancellations",
      tags: ["cancellation", "refund", "deposit", "policy"],
      question: "What is your cancellation and refund policy?",
      answer:
        "Our cancellation terms are fair and transparent. Cancellations made 30+ days prior to the tour start incur only a 10% administrative retention fee (90% refunded). Cancellations between 29–20 days incur a 30% fee, while 19–11 days incur a 60% fee. Because funds are committed in advance for hotels and transport, cancellations within 10 days or no-shows are non-refundable. Please review our full Terms of Service for complete details.",
      highlights: ["30+ days prior: 90% refund", "20–29 days prior: 70% refund", "Processed within 7–10 bank days"],
    },
    {
      id: "best-time-to-visit",
      category: "destinations",
      categoryLabel: "Hotels & Best Season",
      tags: ["best time", "weather", "season", "winter", "monsoon", "climate"],
      question: "What is the best time of year to visit India?",
      answer:
        "The peak travel window for most of India (Delhi, Rajasthan, Golden Triangle, Agra, Varanasi, and South India) is from October through late March, when daytime temperatures are pleasantly sunny and evenings are cool. April through June brings warm summer sunshine ideal for Himalayan hill stations (Himachal, Ladakh, Kashmir), while the monsoon months (July to September) turn Kerala and the Western Ghats into lush, green Ayurvedic paradises.",
      highlights: ["October–March: Ideal for Golden Triangle & Rajasthan", "April–June: Best for the Himalayas", "July–September: Lush Ayurvedic Kerala"],
    },
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: allFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="min-h-screen bg-stone-50/60 text-slate-800">
      {/* Schema.org FAQPage Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />

      {/* Sticky Breadcrumb Bar */}
      <div className="border-b border-stone-200/70 bg-white/80 backdrop-blur-sm sticky top-[120px] md:top-[112px] z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3">
          <Breadcrumb items={[{ label: "Frequently Asked Questions" }]} />
        </div>
      </div>

      {/* Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-stone-900 text-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute top-0 right-0 -mr-28 -mt-28 w-96 h-96 rounded-full bg-orange-500/15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-28 -mb-28 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-60" />

        <div className="relative max-w-4xl mx-auto text-center z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-300 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-4">
            <FaQuestionCircle className="w-4 h-4" />
            <span>Comprehensive Traveler Help Center</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-4 leading-tight">
            Frequently Asked{" "}
            <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-rose-400 bg-clip-text text-transparent">
              Questions
            </span>
          </h1>

          <p className="text-base sm:text-lg text-stone-300 max-w-2xl mx-auto leading-relaxed mb-6 font-normal">
            Everything you need to know about booking private chauffeur tours,
            customizing itineraries, safety protocols, and planning your
            unforgettable voyage across India.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-stone-300">
            <span className="flex items-center gap-1.5">
              <FaStar className="w-3.5 h-3.5 text-amber-400" />
              <span>4.9★ Rated on Tripadvisor</span>
            </span>
            <span className="text-stone-600">•</span>
            <span className="flex items-center gap-1.5">
              <FaCarSide className="w-3.5 h-3.5 text-orange-400" />
              <span>Private Chauffeur Fleets</span>
            </span>
            <span className="text-stone-600">•</span>
            <span className="flex items-center gap-1.5">
              <FaShieldAlt className="w-3.5 h-3.5 text-emerald-400" />
              <span>24/7 Operations Desk</span>
            </span>
          </div>
        </div>
      </section>

      {/* Main FAQ Content Area */}
      <section className="py-12 sm:py-16 max-w-5xl mx-auto px-4 sm:px-6">
        <FaqClient categories={categories} allFaqs={allFaqs} />
      </section>
    </div>
  );
}
