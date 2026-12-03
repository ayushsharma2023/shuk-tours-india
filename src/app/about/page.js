import Breadcrumb from "@/components/Breadcrumb";
import Image from "next/image";
import Link from "next/link";
import CertificatesSection from "@/components/CertificatesSection";
import {
  FaCalendarAlt,
  FaMapMarkerAlt,
  FaAward,
  FaHeart,
  FaLeaf,
  FaGlobeAmericas,
  FaCheckCircle,
  FaCarSide,
  FaUserShield,
  FaHeadset,
  FaCompass,
  FaHandshake,
  FaArrowRight,
  FaQuoteLeft,
} from "react-icons/fa";
import { FaStar, FaPeopleGroup } from "react-icons/fa6";

export const metadata = {
  title: "About Shuk Tours India - Our Mission, Vision & Values",
  description:
    "Learn about Shuk Tours India, your premier travel partner since 2020. Discover our mission to craft authentic private journeys, sustainable tourism, core values, and passionate local specialists dedicated to showcasing India's cultural heritage.",

  keywords: [
    "about Shuk Tours India",
    "about our travel company",
    "India tour operator",
    "India tourism company",
    "travel company mission",
    "travel company vision",
    "sustainable tourism India",
    "India cultural tourism",
    "Shuk Tours India team",
    "India travel experts",
    "India travel agency",
    "tour operator story India",
  ],

  openGraph: {
    title: "About Shuk Tours India - Our Mission, Vision & Values",
    description:
      "Discover the mission, vision, and values that drive Shuk Tours India. Meet the passionate team behind unforgettable travel experiences across India.",
    url: "https://shuk-tours-india.com/about",
    siteName: "Shuk Tours India",
    images: [
      {
        url: "/page-0004.jpg",
        width: 1200,
        height: 630,
        alt: "About Shuk Tours India",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "About Shuk Tours India - Our Mission, Vision & Values",
    description:
      "Explore the story behind Shuk Tours India and meet the team committed to delivering world-class travel experiences in India.",
    images: ["/page-0007.jpg"],
  },

  alternates: {
    canonical: "https://shuk-tours-india.com/about",
  },
};

export default function AboutPage() {
  const stats = [
    {
      label: "Founded",
      value: "2020",
      sub: "Gurugram, India",
      icon: FaCalendarAlt,
      accent: "from-amber-500 to-orange-600",
      bg: "bg-amber-50 text-amber-700 border-amber-200/70",
    },
    {
      label: "Tripadvisor Rating",
      value: "4.9 ★",
      sub: "Top Rated Operator",
      icon: FaStar,
      accent: "from-emerald-500 to-teal-600",
      bg: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
    },
    {
      label: "Custom Packages",
      value: "80+",
      sub: "Across all regions",
      icon: FaCompass,
      accent: "from-blue-500 to-indigo-600",
      bg: "bg-blue-50 text-blue-700 border-blue-200/70",
    },
    {
      label: "Key Destinations",
      value: "35+",
      sub: "North, South, East & West",
      icon: FaMapMarkerAlt,
      accent: "from-rose-500 to-red-600",
      bg: "bg-rose-50 text-rose-700 border-rose-200/70",
    },
  ];

  const pillars = [
    {
      icon: FaHeart,
      title: "Soulful Authenticity",
      tagline: "More than sightseeing",
      description:
        "We immerse you into the genuine tapestry of Indian life—from private dawn boat rides along the ghats of Varanasi to dining with royal descendants in Rajasthan.",
      color: "text-rose-600",
      bg: "bg-rose-50 border-rose-100",
    },
    {
      icon: FaCarSide,
      title: "Private Chauffeur Luxury",
      tagline: "Total peace of mind",
      description:
        "Every journey is serviced by our fleet of immaculately maintained, climate-controlled vehicles with experienced, background-verified professional chauffeurs.",
      color: "text-amber-600",
      bg: "bg-amber-50 border-amber-100",
    },
    {
      icon: FaUserShield,
      title: "Certified Storytellers",
      tagline: "Government-licensed guides",
      description:
        "Our multilingual guides aren't just historical instructors; they are passionate cultural custodians who breathe vivid history into monuments and ancient bazaars.",
      color: "text-teal-600",
      bg: "bg-teal-50 border-teal-100",
    },
    {
      icon: FaLeaf,
      title: "Responsible Stewardship",
      tagline: "Protecting our heritage",
      description:
        "We champion sustainable, low-impact tourism. A portion of every journey empowers indigenous artisans, village conservation trusts, and eco-sensitive reserves.",
      color: "text-emerald-600",
      bg: "bg-emerald-50 border-emerald-100",
    },
    {
      icon: FaHeadset,
      title: "24/7 Dedicated Concierge",
      tagline: "Never on your own",
      description:
        "From the moment your flight touches down to your final departure, our Gurugram control center provides around-the-clock live flight tracking and personal assistance.",
      color: "text-indigo-600",
      bg: "bg-indigo-50 border-indigo-100",
    },
    {
      icon: FaHandshake,
      title: "100% Transparent Value",
      tagline: "Zero hidden surcharges",
      description:
        "Clear, itemized pricing without surprise commissions or forced retail stops. What you see is what you pay, delivering unmatched value for discerning explorers.",
      color: "text-orange-600",
      bg: "bg-orange-50 border-orange-100",
    },
  ];

  const timeline = [
    {
      year: "2020",
      title: "The Genesis",
      desc: "Founded in Gurugram with a vision to provide trustworthy, transparent, chauffeur-driven private experiences across Delhi, Agra, and Jaipur.",
    },
    {
      year: "2022",
      title: "Expanding Horizons",
      desc: "Extended circuits across Royal Rajasthan palaces, Himalayan foothills in Himachal, and spiritual corridors across Varanasi and Ayodhya.",
    },
    {
      year: "2024",
      title: "South India & Luxury Fleets",
      desc: "Introduced bespoke Kerala backwater houseboat journeys, Goa wellness retreats, and upgraded our premium executive vehicle fleet.",
    },
    {
      year: "Today",
      title: "A Trusted Global Partner",
      desc: "Welcoming travelers from over 40 nations with verified 5-star ratings on Tripadvisor, crafting custom memories that last a lifetime.",
    },
  ];

  const values = [
    {
      name: "Atithi Devo Bhava",
      desc: "Treating every traveler not merely as a guest, but as an honored member of our extended family.",
    },
    {
      name: "Unwavering Integrity",
      desc: "Transparent quotes, truthful advice on itineraries, and ethical fair-trade partnerships with local communities.",
    },
    {
      name: "Traveler Safety Above All",
      desc: "GPS-tracked sanitized fleets, verified stays, and round-the-clock safety monitoring across all states.",
    },
    {
      name: "Tailored Perfection",
      desc: "No cookie-cutter itineraries; every single tour is dynamically tailored to your pace, passions, and curiosities.",
    },
  ];

  return (
    <div className="min-h-screen bg-stone-50/60 text-slate-800">
      {/* Top Breadcrumb Bar */}
      <div className="border-b border-stone-200/70 bg-white/80 backdrop-blur-sm sticky top-[120px] md:top-[112px] z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3">
          <Breadcrumb items={[{ label: "About Us" }]} />
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-stone-900 text-white py-16 sm:py-24 lg:py-28 px-4 sm:px-6 lg:px-8">
        {/* Subtle Ambient Background Orbs */}
        <div className="absolute top-0 right-0 -mr-28 -mt-28 w-96 h-96 rounded-full bg-orange-500/15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-28 -mb-28 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-60" />

        <div className="relative max-w-5xl mx-auto text-center z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-300 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-6 shadow-xs">
            <span>✨</span>
            <span>Discover Shuk Tours India • Est. 2020</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            Crafting Authentic Journeys Through{" "}
            <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-rose-400 bg-clip-text text-transparent">
              India’s Timeless Soul
            </span>
          </h1>

          <p className="max-w-3xl mx-auto text-base sm:text-lg lg:text-xl text-stone-300 leading-relaxed font-normal mb-8">
            We are your trusted, locally rooted private tour partner in India.
            Since 2020, we have helped thousands of global travelers experience
            the colors, majesty, and heartfelt warmth of this ancient land with
            unrivaled comfort, safety, and storytelling.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/packages"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-red-600 text-white font-semibold text-sm sm:text-base shadow-lg shadow-orange-500/25 hover:from-orange-600 hover:to-red-700 transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>Explore Tour Packages</span>
              <FaArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm sm:text-base border border-white/20 transition-all duration-200"
            >
              <span>Contact Specialists</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Key Numbers Ribbon */}
      <section className="relative -mt-10 sm:-mt-12 z-20 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-5 sm:p-6 shadow-xl border border-stone-200/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs sm:text-sm font-semibold text-stone-500 uppercase tracking-wider">
                  {stat.label}
                </span>
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.bg} border`}
                >
                  <stat.icon className="w-5 h-5" />
                </div>
              </div>
              <div>
                <div
                  className={`text-2xl sm:text-3xl lg:text-4xl font-black bg-gradient-to-r ${stat.accent} bg-clip-text text-transparent`}
                >
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-stone-600 mt-1 font-medium">
                  {stat.sub}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Story & Legacy Section */}
      <section className="py-16 sm:py-24 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 text-orange-800 text-xs font-bold uppercase tracking-wider">
              <span>🌟</span>
              <span>Our Origins & Purpose</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Born from a Passion to Reveal the True Essence of India
            </h2>

            <div className="space-y-4 text-stone-600 text-base sm:text-lg leading-relaxed">
              <p>
                India is not just a destination on a map; it is a sensory
                symphony of ancient chants, architectural wonders, vibrant spice
                markets, and centuries of warmth. Yet, traveling across India can
                sometimes feel daunting without the right guide.
              </p>
              <p>
                In 2020, <strong className="text-slate-900 font-semibold">Shuk Tours India</strong> was founded in Gurugram with a simple, unwavering mission: to provide international and domestic voyagers with seamless, private, chauffeur-driven journeys that blend 5-star reliability with intimate cultural encounters.
              </p>
              <p>
                We started with bespoke private circuits across Delhi, Agra, and
                the royal palaces of Jaipur. Today, our footprint spans the holy
                ghats of Varanasi, the sand dunes of Jaisalmer, the tranquil
                backwaters of Kerala, and the mystical temples of South India.
              </p>
            </div>

            {/* Testimonial Quote Pill */}
            <div className="relative mt-4 p-5 rounded-2xl bg-gradient-to-r from-orange-50 via-amber-50 to-stone-50 border border-orange-200/70">
              <FaQuoteLeft className="w-6 h-6 text-orange-400/60 mb-2" />
              <p className="italic text-sm sm:text-base text-stone-700 font-medium leading-relaxed">
                “Our travelers don&apos;t just visit monuments; they sip chai with
                local artisans, hear forgotten legends from elderly temple
                scholars, and travel with the peace of mind of having a trusted
                friend on the ground.”
              </p>
              <div className="mt-3 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-orange-500 text-white font-bold flex items-center justify-center text-xs">
                  ST
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-bold text-slate-900">
                    The Shuk Tours Leadership Team
                  </div>
                  <div className="text-xs text-stone-500">Gurugram, Haryana</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Visual Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900 aspect-4/5 group">
              <Image
                src="/india-gate.png"
                alt="Shuk Tours India Heritage"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-2xl bg-white/95 backdrop-blur-md shadow-xl border border-stone-100">
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                    Government Registered & Verified
                  </span>
                </div>
                <h4 className="text-base sm:text-lg font-bold text-slate-900">
                  Headquartered in Gurugram
                </h4>
                <p className="text-xs text-stone-600 mt-1">
                  Rajendra Park, Gurugram, 122001 • 24/7 Operations Hub
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Cards */}
      <section className="py-16 bg-white border-y border-stone-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold text-orange-600 uppercase tracking-widest bg-orange-50 px-3.5 py-1.5 rounded-full border border-orange-200">
              Our Compass
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
              Mission, Vision & Guiding Philosophy
            </h2>
            <p className="text-stone-600 text-base sm:text-lg mt-3">
              The driving principles that shape every itinerary, reservation,
              and traveler experience.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission */}
            <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-orange-50/60 via-white to-stone-50 border border-orange-200/70 shadow-lg relative overflow-hidden group hover:border-orange-300 transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-orange-500 to-amber-500 text-white flex items-center justify-center mb-6 shadow-md shadow-orange-500/20 group-hover:scale-110 transition-transform duration-300">
                <FaHeart className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                Our Mission
              </h3>
              <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
                To create seamless, deeply authentic, and culturally immersive
                travel experiences that bridge global travelers with the soul of
                India—celebrating its living heritage, regional diversity, and
                legendary hospitality with uncompromised safety and comfort.
              </p>
            </div>

            {/* Vision */}
            <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-teal-50/60 via-white to-stone-50 border border-teal-200/70 shadow-lg relative overflow-hidden group hover:border-teal-300 transition-all duration-300">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-teal-500 to-emerald-500 text-white flex items-center justify-center mb-6 shadow-md shadow-teal-500/20 group-hover:scale-110 transition-transform duration-300">
                <FaGlobeAmericas className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-3">
                Our Vision
              </h3>
              <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
                To stand as India’s most revered and trusted boutique travel
                operator—championing responsible, sustainable eco-tourism that
                enriches visiting travelers while empowering the local
                communities, guides, and heritage craftsmen who call India home.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* The 6 Pillars / Why Choose Us */}
      <section className="py-16 sm:py-24 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold text-orange-600 uppercase tracking-widest bg-orange-50 px-3.5 py-1.5 rounded-full border border-orange-200">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
            The Shuk Tours Standard of Excellence
          </h2>
          <p className="text-stone-600 text-base sm:text-lg mt-3">
            Every minute of your journey is crafted with meticulous attention to
            detail, security, and memorable hospitality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {pillars.map((item, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-7 shadow-md border border-stone-200/70 hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 group flex flex-col justify-between"
            >
              <div>
                <div
                  className={`w-14 h-14 rounded-2xl ${item.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  <item.icon className={`w-7 h-7 ${item.color}`} />
                </div>
                <div className="text-xs font-semibold text-stone-400 uppercase tracking-wider mb-1">
                  {item.tagline}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-orange-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Our Growth Timeline */}
      <section className="py-16 bg-stone-900 text-white relative overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold text-orange-400 uppercase tracking-widest bg-orange-500/20 px-3.5 py-1.5 rounded-full border border-orange-500/30">
              Milestones
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 tracking-tight">
              Our Journey Through the Years
            </h2>
            <p className="text-stone-400 text-base sm:text-lg mt-3">
              How humble beginnings in NCR evolved into a trusted international
              travel partner.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {timeline.map((step, idx) => (
              <div
                key={idx}
                className="bg-stone-800/80 rounded-2xl p-6 border border-stone-700/70 relative hover:border-orange-500/50 transition-colors duration-300"
              >
                <div className="text-3xl font-black bg-gradient-to-r from-orange-400 to-amber-300 bg-clip-text text-transparent mb-2">
                  {step.year}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {step.title}
                </h3>
                <p className="text-stone-300 text-sm leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-16 sm:py-24 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-xs font-bold text-orange-600 uppercase tracking-widest bg-orange-50 px-3.5 py-1.5 rounded-full border border-orange-200">
            Unwavering Commitments
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-3 tracking-tight">
            Our Core Values
          </h2>
          <p className="text-stone-600 text-base sm:text-lg mt-3">
            Every booking, route suggestion, and hotel collaboration adheres to
            these non-negotiable standards.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {values.map((v, i) => (
            <div
              key={i}
              className="flex items-start gap-4 p-6 rounded-2xl bg-white border border-stone-200 shadow-xs hover:shadow-md transition-shadow"
            >
              <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                <FaCheckCircle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">
                  {v.name}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                  {v.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications & Accreditations */}
      <CertificatesSection />

      {/* Inspiring Bottom CTA Banner */}
      <section className="py-16 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-orange-600 via-orange-500 to-red-600 p-8 sm:p-14 text-white shadow-2xl">
          <div className="relative z-10 max-w-3xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/20 text-white text-xs font-bold uppercase tracking-wider mb-4">
              Begin Your Exploration
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-4">
              Ready to Discover India on Your Terms?
            </h2>
            <p className="text-orange-100 text-base sm:text-lg leading-relaxed mb-8">
              Speak with our destination architects today. We will design a
              personalized itinerary matched to your exact interests, dates, and
              budget—free of charge.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="px-6 py-3.5 rounded-xl bg-white text-orange-600 hover:bg-stone-50 font-bold text-sm sm:text-base shadow-md transition-all hover:scale-105"
              >
                Request Custom Itinerary
              </Link>
              <Link
                href="https://wa.me/919871211186"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-slate-950 hover:bg-slate-900 text-white font-bold text-sm sm:text-base shadow-md transition-all"
              >
                Instant WhatsApp Chat
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
