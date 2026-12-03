import { Poppins } from "next/font/google";

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});
import "./styles/globals.css";
import Link from "next/link";
import Header from "@/landing/Header";
import Footer from "@/landing/Footer";
import { FaWhatsapp, FaEnvelope } from "react-icons/fa";

export const metadata = {
  metadataBase: new URL("https://shuk-tours-india.com"),
  title: {
    default:
      "Shuk Tours India - Best Travel Partner for India Tours & Packages",
    template: "%s | Shuk Tours India",
  },

  description:
    "Discover the best travel experiences in India with Shuk Tours India. Explore customized tour packages, cultural tours, adventure trips, and more. Your trusted travel partner for unforgettable journeys across India.",

  keywords: [
    "India tours",
    "India tourism",
    "India travel packages",
    "best India tour operator",
    "India holiday packages",
    "India vacation packages",
    "north India tours",
    "south India tours",
    "Rajasthan tour packages",
    "Golden Triangle tours",
    "Delhi Agra Jaipur tours",
    "Kerala tour packages",
    "Goa holiday packages",
    "Himachal Pradesh tours",
    "Honeymoon packages India",
    "India adventure tours",
    "cultural tours India",
    "heritage tours India",
    "wildlife tours India",
    "luxury tours India",
    "budget tours India",
    "private tours India",
    "customized India tours",
    "group tours India",
    "India sightseeing packages",
    "guided tours India",
    "India travel itinerary",
    "India trip planner",
    "India tourism guide",
    "top places to visit in India",
    "India pilgrimage tours",
    "spiritual tours India",
    "Ayodhya tour packages",
    "Varanasi tour packages",
    "Taj Mahal tours",
    "temple tours India",
    "family tour packages India",
    "India travel agency",
    "best travel partner India",
    "tour operators in India",
    "trusted India tour company",
    "India tourist attractions",
    "India tourism services",
    "airport pickup India",
    "taxi services India tourism",
    "India road trips",
    "India travel experiences",
    "India eco tourism",
    "India adventure travel",
    "India cultural experiences",
  ],
  authors: [{ name: "Shuk Tours India" }],
  creator: "Shuk Tours India",
  publisher: "Shuk Tours India",

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    title: "Shuk Tours India - Best Travel Partner for India Tours & Packages",
    description:
      "Discover world-class travel experiences in India with customized tour packages from Shuk Tours India.",
    url: "https://shuk-tours-india.com",
    siteName: "Shuk Tours India",
    images: [
      {
        url: "/page-0004.jpg",
        width: 1200,
        height: 630,
        alt: "Shuk Tours India",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Shuk Tours India - Best Travel Partner for India Tours & Packages",
    description:
      "Discover the best travel experiences in India with Shuk Tours India. Explore customized tours and packages.",
    images: ["/page-0007.jpg"],
    creator: "shuktoursindia",
  },

  alternates: {
    canonical: "https://shuk-tours-india.com",
  },

  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1.0,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={poppins.className}
        style={{ backgroundColor: "#ffffff" }}
      >
        <Header />
        <main className="grow pt-[120px] md:pt-[112px]">{children}</main>

        <Footer />
        {/* WhatsApp Floating Button */}
        <Link
          href="https://wa.me/919871211186" // Replace with your phone number and country code
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25d366] rounded-full shadow-lg transition-transform transform hover:scale-110 hover:bg-[#128c7e]"
          aria-label="Chat on WhatsApp"
        >
          <FaWhatsapp className="w-12 h-10 text-white" />
        </Link>

        {/* Email Floating Button */}
        <Link
          href="mailto:shuk.toursindia@gmail.com"
          className="fixed bottom-24 right-6 z-50 flex items-center justify-center w-14 h-14 bg-orange-600 rounded-full shadow-lg transition-transform transform hover:scale-110 hover:bg-orange-700"
          aria-label="Send Email"
        >
          <FaEnvelope className="w-6 h-6 text-white" />
        </Link>

        {/* Add Organization and LocalBusiness JSON-LD to root layout.js */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Shuk Tours India",
              url: "https://shuk-tours-india.com",
              logo: "https://shuk-tours-india.com/logo.png",
              description: "Your best travel partner in India",
              foundingDate: "2020",
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-9871211186",
                contactType: "customer service",
                availableLanguage: "English",
              },
              address: {
                "@type": "PostalAddress",
                streetAddress: "Rajendra Park",
                addressLocality: "Gurugram",
                addressRegion: "Haryana",
                postalCode: "122001",
                addressCountry: "IN",
              },
              sameAs: [
                "https://www.facebook.com/profile.php?id=61581329095039",
                "https://www.linkedin.com/in/shuk-tours-india-660102386",
                "https://x.com/Shuktourindia98",
                "https://www.instagram.com/shuktours_india",
              ],
            }),
          }}
        />

        {/* Add WebSite JSON-LD for search functionality */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Shuk Tours India",
              url: "https://shuk-tours-india.com",
              potentialAction: {
                "@type": "SearchAction",
                target:
                  "https://shuk-tours-india.com/search?q={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />

        {/* Add Tour/Product JSON-LD to package detail pages */}

        {/* Razorpay Checkout Script */}
        <script src="https://checkout.razorpay.com/v1/checkout.js" async />
      </body>
    </html>
  );
}
