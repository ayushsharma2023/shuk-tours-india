import Breadcrumb from "@/components/Breadcrumb";
import LegalTableOfContents from "@/components/LegalTableOfContents";
import {
  FaClock,
  FaCheckCircle,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaShieldAlt,
} from "react-icons/fa";

export default function LegalPageLayout({
  title,
  tagline,
  lastUpdated,
  version,
  badgeText,
  badgeIcon = <FaShieldAlt className="w-4 h-4" />,
  breadcrumbLabel,
  summaryCards = [],
  sections = [],
}) {
  const tocSections = sections.map((sec) => ({
    id: sec.id,
    title: sec.title,
  }));

  return (
    <div className="min-h-screen bg-stone-50/70 text-slate-800">
      {/* Breadcrumb Sticky Bar */}
      <div className="border-b border-stone-200/70 bg-white/80 backdrop-blur-sm sticky top-[120px] md:top-[112px] z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3">
          <Breadcrumb items={[{ label: breadcrumbLabel || title }]} />
        </div>
      </div>

      {/* Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-stone-900 text-white py-14 sm:py-18 px-4 sm:px-6 lg:px-8">
        <div className="absolute top-0 right-0 -mr-28 -mt-28 w-96 h-96 rounded-full bg-orange-500/15 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-28 -mb-28 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-300 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-4">
            {badgeIcon}
            <span>{badgeText || "Official Document"}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            {title}
          </h1>

          <p className="text-base sm:text-lg text-stone-300 max-w-2xl mx-auto leading-relaxed mb-6 font-normal">
            {tagline}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-stone-400">
            <span className="flex items-center gap-1.5">
              <FaClock className="w-3.5 h-3.5 text-orange-400" />
              <span>Last Revised: {lastUpdated}</span>
            </span>
            <span className="text-stone-600">•</span>
            <span>Version: {version}</span>
            <span className="text-stone-600">•</span>
            <span className="text-emerald-400 font-semibold flex items-center gap-1">
              <FaCheckCircle className="w-3.5 h-3.5" /> Legally Binding
            </span>
          </div>
        </div>
      </section>

      {/* Executive Summary Cards */}
      {summaryCards.length > 0 && (
        <section className="relative -mt-6 sm:-mt-8 z-20 max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {summaryCards.map((card, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 shadow-lg border border-stone-200/90 transition-all hover:shadow-xl"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm ${card.bg || "bg-orange-50 text-orange-600"}`}
                  >
                    {card.icon || "✓"}
                  </div>
                  <h2 className="text-sm font-bold text-slate-900">
                    {card.title}
                  </h2>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Main Two-Column Layout */}
      <section className="py-12 sm:py-16 max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Sticky Table of Contents (Desktop) */}
          <aside className="lg:col-span-4 sticky top-[180px] hidden lg:block">
            <LegalTableOfContents sections={tocSections} />
          </aside>

          {/* Main Content Body */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-10 shadow-lg border border-stone-200/90 space-y-12">
            {sections.map((section, idx) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-36 border-b border-stone-100 pb-10 last:border-b-0 last:pb-0"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-lg bg-orange-100 text-orange-800 text-xs font-bold flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                    {section.title}
                  </h2>
                </div>

                <div className="text-stone-600 text-sm sm:text-base leading-relaxed space-y-4">
                  {section.content}
                </div>
              </section>
            ))}

            {/* Official Support & Grievance Mechanism Card */}
            <div className="mt-8 p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-stone-900 to-slate-950 text-white shadow-xl">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500/20 text-orange-400 flex items-center justify-center">
                  <FaShieldAlt className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">
                    Grievance Officer & Official Inquiries
                  </h3>
                  <p className="text-xs text-stone-400">
                    Shuk Tours India • Legal & Operations Desk
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-5 pt-4 border-t border-stone-800 text-xs text-stone-300">
                <div className="flex items-start gap-2.5">
                  <FaMapMarkerAlt className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <span>Rajendra Park, Gurugram 122001, Haryana, India</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <FaPhoneAlt className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <a
                    href="tel:+919871211186"
                    className="hover:text-white transition-colors"
                  >
                    +91 98712 11186
                  </a>
                </div>
                <div className="flex items-start gap-2.5">
                  <FaEnvelope className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                  <a
                    href="mailto:shuk.toursindia@gmail.com"
                    className="hover:text-white transition-colors break-all"
                  >
                    shuk.toursindia@gmail.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
