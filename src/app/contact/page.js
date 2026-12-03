import Link from "next/link";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaHeadset,
  FaShieldAlt,
  FaStar,
  FaBolt,
  FaYoutube,
  FaWhatsapp,
  FaDirections,
} from "react-icons/fa";
import Breadcrumb from "@/components/Breadcrumb";
import ContactFormClient from "@/components/ContactFormClient";
import ContactFaqAccordion from "@/components/ContactFaqAccordion";

export const metadata = {
  title: "Contact Shuk Tours India - Get in Touch",
  description:
    "Get in touch with Shuk Tours India for your travel needs. Find our address in Gurugram, phone number, email, working hours, and submit your custom travel inquiry for tailored India packages.",

  keywords: [
    "contact Shuk Tours India",
    "travel company contact",
    "India tour operator contact",
    "India tourism company contact",
    "Shuk Tours India address",
    "Shuk Tours India phone",
    "Shuk Tours India email",
    "travel agency contact India",
    "tour operator contact India",
    "India travel booking contact",
  ],

  openGraph: {
    title: "Contact Shuk Tours India - Get in Touch",
    description:
      "Reach out to Shuk Tours India for personalized travel experiences. Contact us via phone, email, or visit our office in Gurugram for all your India tour inquiries.",
    url: "https://shuk-tours-india.com/contact",
    siteName: "Shuk Tours India",
    images: [
      {
        url: "/page-0004.jpg",
        width: 1200,
        height: 630,
        alt: "Contact Shuk Tours India",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Contact Shuk Tours India - Get in Touch",
    description:
      "Connect with Shuk Tours India for expert travel advice and booking. Find our contact details and social media links for seamless communication.",
    images: ["/page-0007.jpg"],
  },

  alternates: {
    canonical: "https://shuk-tours-india.com/contact",
  },
};

export default function ContactPage() {
  const guarantees = [
    {
      icon: FaHeadset,
      title: "24/7 Concierge Support",
      desc: "Round-the-clock live dispatch assistance to ensure your voyage across India is relaxed and worry-free.",
      color: "text-rose-600",
      bg: "bg-rose-50 border-rose-100",
    },
    {
      icon: FaShieldAlt,
      title: "Secure & Verified Booking",
      desc: "Bank-grade encrypted payments via Razorpay with instant digital receipts and verified vouchers.",
      color: "text-emerald-600",
      bg: "bg-emerald-50 border-emerald-100",
    },
    {
      icon: FaStar,
      title: "Top Rated on Tripadvisor",
      desc: "Consistently rated 5 stars for authentic heritage storytelling, spotless cars, and honest hospitality.",
      color: "text-amber-600",
      bg: "bg-amber-50 border-amber-100",
    },
    {
      icon: FaBolt,
      title: "Fast Response Time",
      desc: "Get initial answers in under 15 minutes, with full customized day-by-day itineraries sent within 2 hours.",
      color: "text-indigo-600",
      bg: "bg-indigo-50 border-indigo-100",
    },
  ];

  return (
    <div className="min-h-screen bg-stone-50/60 text-slate-800">
      {/* Breadcrumb Sticky Bar */}
      <div className="border-b border-stone-200/70 bg-white/80 backdrop-blur-sm sticky top-[120px] md:top-[112px] z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3">
          <Breadcrumb items={[{ label: "Contact Us" }]} />
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-stone-900 text-white py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute top-0 right-0 -mr-28 -mt-28 w-96 h-96 rounded-full bg-orange-500/15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-28 -mb-28 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-60" />

        <div className="relative max-w-4xl mx-auto text-center z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-300 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-4">
            <span>📞</span>
            <span>We’re At Your Service • 24/7 Operations Hub</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-5 leading-tight">
            Let’s Plan Your{" "}
            <span className="bg-gradient-to-r from-orange-400 via-amber-300 to-rose-400 bg-clip-text text-transparent">
              Incredible India
            </span>{" "}
            Voyage
          </h1>

          <p className="text-base sm:text-lg text-stone-300 max-w-2xl mx-auto leading-relaxed mb-8">
            Have questions about an itinerary, private chauffeurs, or bespoke
            palace stays? Reach out to our Gurugram destination specialists
            today.
          </p>

          {/* Instant Action Strip */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <a
              href="https://wa.me/919871211186"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl bg-[#25D366] hover:bg-[#20b858] text-white font-bold text-sm shadow-lg shadow-emerald-900/30 transition-all hover:-translate-y-0.5"
            >
              <FaWhatsapp className="w-5 h-5" />
              <span>Instant WhatsApp Chat</span>
            </a>
            <a
              href="tel:+919871211186"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm shadow-lg shadow-orange-900/30 transition-all hover:-translate-y-0.5"
            >
              <FaPhoneAlt className="w-4 h-4" />
              <span>Call +91 98712 11186</span>
            </a>
            <a
              href="mailto:shuk.toursindia@gmail.com"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-bold text-sm border border-white/20 transition-all"
            >
              <FaEnvelope className="w-4 h-4 text-orange-400" />
              <span>Email Our Team</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Two-Column Contact Section */}
      <section className="py-14 sm:py-20 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Comprehensive Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-bold text-orange-600 uppercase tracking-widest bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
                Official Headquarters
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-3 tracking-tight">
                Connect Directly With Our Local Team
              </h2>
              <p className="text-stone-600 text-sm sm:text-base mt-2">
                Whether you are starting from scratch or already have a flight
                booked, we are here to support every step of your trip.
              </p>
            </div>

            {/* Contact Cards Grid */}
            <div className="space-y-4">
              {/* Address */}
              <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs hover:shadow-md transition-shadow flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center shrink-0 border border-orange-100">
                  <FaMapMarkerAlt className="w-5 h-5" />
                </div>
                <div className="grow">
                  <div className="text-xs font-semibold text-stone-400 uppercase tracking-wider">
                    Our Location
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    Gurugram Office
                  </h3>
                  <p className="text-stone-600 text-sm mt-0.5 leading-relaxed">
                    Rajendra Park, Gurugram, Haryana 122001, India
                  </p>
                  <a
                    href="https://maps.google.com/?q=Rajendra+Park,+Gurugram+122001,+India"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-600 hover:text-orange-700 mt-2 hover:underline"
                  >
                    <FaDirections className="w-3.5 h-3.5" />
                    <span>Get Directions on Google Maps</span>
                  </a>
                </div>
              </div>

              {/* Phone & Hotline */}
              <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs hover:shadow-md transition-shadow flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 border border-emerald-100">
                  <FaPhoneAlt className="w-5 h-5" />
                </div>
                <div className="grow">
                  <div className="text-xs font-semibold text-stone-400 uppercase tracking-wider">
                    Phone & WhatsApp Hotline
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    +91 98712 11186
                  </h3>
                  <p className="text-stone-600 text-xs mt-0.5">
                    Direct Chauffeur Dispatch & Itinerary Bookings
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <a
                      href="tel:+919871211186"
                      className="text-xs font-bold text-emerald-600 hover:text-emerald-700 underline"
                    >
                      Call Now
                    </a>
                    <span className="text-stone-300">•</span>
                    <a
                      href="https://wa.me/919871211186"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-emerald-600 hover:text-emerald-700 underline"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs hover:shadow-md transition-shadow flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 border border-blue-100">
                  <FaEnvelope className="w-5 h-5" />
                </div>
                <div className="grow">
                  <div className="text-xs font-semibold text-stone-400 uppercase tracking-wider">
                    Email Correspondence
                  </div>
                  <h3 className="text-base font-bold text-slate-900 break-all">
                    shuk.toursindia@gmail.com
                  </h3>
                  <p className="text-stone-600 text-xs mt-0.5">
                    For custom proposals, hotel vouchers & group reservations
                  </p>
                  <a
                    href="mailto:shuk.toursindia@gmail.com"
                    className="inline-block text-xs font-bold text-blue-600 hover:text-blue-700 mt-2 underline"
                  >
                    Send Email
                  </a>
                </div>
              </div>

              {/* Working Hours */}
              <div className="p-5 rounded-2xl bg-white border border-stone-200 shadow-xs hover:shadow-md transition-shadow flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 border border-purple-100">
                  <FaClock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-stone-400 uppercase tracking-wider">
                    Business Hours
                  </div>
                  <h3 className="text-base font-bold text-slate-900">
                    Monday – Sunday: 9:00 AM – 8:00 PM IST
                  </h3>
                  <p className="text-stone-600 text-xs mt-0.5">
                    Emergency On-Tour Concierge: <strong>24 Hours / 7 Days</strong>
                  </p>
                </div>
              </div>
            </div>

            {/* Social Channels Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-stone-900 to-slate-900 text-white shadow-lg">
              <h4 className="text-sm font-bold uppercase tracking-wider text-orange-400 mb-1">
                Follow Our Expeditions
              </h4>
              <p className="text-xs text-stone-400 mb-4">
                See traveler snapshots, seasonal highlights, and cultural stories
                across India.
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href="https://www.facebook.com/share/194EuASBRj/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-[#1877F2] flex items-center justify-center text-white hover:scale-110 transition-transform shadow-sm"
                  aria-label="Facebook"
                >
                  <FaFacebookF className="w-4 h-4" />
                </a>
                <a
                  href="https://www.instagram.com/shuktours_india?igsh=MWJpdGcwaW8wN3cxbQ=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 via-pink-600 to-purple-600 flex items-center justify-center text-white hover:scale-110 transition-transform shadow-sm"
                  aria-label="Instagram"
                >
                  <FaInstagram className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/shuk-tours-india-660102386?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-[#0A66C2] flex items-center justify-center text-white hover:scale-110 transition-transform shadow-sm"
                  aria-label="LinkedIn"
                >
                  <FaLinkedinIn className="w-4 h-4" />
                </a>
                <a
                  href="https://youtube.com/@shuktours?si=QIFv9pPz9a5Kz9LN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-xl bg-[#FF0000] flex items-center justify-center text-white hover:scale-110 transition-transform shadow-sm"
                  aria-label="YouTube"
                >
                  <FaYoutube className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <ContactFormClient />
          </div>
        </div>
      </section>

      {/* Trust & Service Highlights */}
      <section className="py-14 bg-white border-y border-stone-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold text-orange-600 uppercase tracking-widest bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
              Peace of Mind
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 tracking-tight">
              Why Travelers Place Their Trust in Shuk Tours
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {guarantees.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-stone-50 border border-stone-200/80 hover:bg-white hover:shadow-lg transition-all duration-300"
              >
                <div
                  className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center mb-4`}
                >
                  <item.icon className={`w-6 h-6 ${item.color}`} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-14 sm:py-20 bg-stone-100/70 border-t border-stone-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="text-xs font-bold text-orange-600 uppercase tracking-widest bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
              Clear Answers
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-stone-600 text-sm mt-1">
              Quick answers regarding booking inquiries, airport arrivals, and private tours.
            </p>
          </div>

          <ContactFaqAccordion />
        </div>
      </section>
    </div>
  );
}
