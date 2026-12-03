"use client";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import OfferStrip from "@/components/OfferStrip";
import {
  FaCompass,
  FaRoute,
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaQuestionCircle,
  FaWhatsapp,
  FaShieldAlt,
  FaChevronDown,
  FaChevronRight,
} from "react-icons/fa";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDestinationsOpen, setIsDestinationsOpen] = useState(false);
  const [destinations, setDestinations] = useState([]);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  const handleEnquiryClick = (e) => {
    if (pathname === "/") {
      const el = document.getElementById("inquiry-box");
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handlePopState = () => {
      setIsMenuOpen(false);
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/tours", { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : []))
      .then((tours) => setDestinations(tours))
      .catch((error) => {
        if (error.name !== "AbortError") {
          console.error("Failed to load tour destinations:", error);
        }
      });

    return () => controller.abort();
  }, []);

  const getTourHref = (name) =>
    `/tours/${name
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "")}`;

  const isTransparent = pathname === "/" && !isScrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-40 transition-all duration-300 ease-in-out backdrop-blur-md ${
        isMenuOpen
          ? "bg-slate-950 border-b border-white/10 shadow-2xl"
          : isTransparent
          ? "bg-slate-950/30 border-b border-white/10 shadow-none"
          : "bg-white/75 border-b border-slate-200/50 shadow-xs"
      }`}
    >
      <OfferStrip />
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-20 md:h-18">
          {/* Site branding */}
          <div className="shrink-0 mr-2 sm:mr-4">
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center space-x-1 sm:space-x-2"
            >
              <Image
                src="/logo.png"
                alt="Shuk Tours India Logo"
                width={40}
                height={40}
                className="rounded-full w-8 h-8 sm:w-12 sm:h-12 md:w-15 md:h-15"
              />
              <span
                className={`text-sm sm:text-lg md:text-xl font-bold whitespace-nowrap transition-colors duration-300 ${
                  isMenuOpen || isTransparent
                    ? "text-white drop-shadow-md"
                    : "bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-red-600"
                }`}
              >
                SHUK TOURS INDIA
              </span>
            </Link>
          </div>

          {/* Mobile enquiry button */}
          <div className="md:hidden flex shrink-0 items-center">
            <Link
              href="/#inquiry-box"
              onClick={(e) => {
                setIsMenuOpen(false);
                handleEnquiryClick(e);
              }}
              className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-gradient-to-r from-orange-500 to-red-600 px-3 py-1.5 text-xs font-semibold text-white shadow-md active:scale-95 transition-transform"
            >
              Enquiry Now
            </Link>
          </div>

          {/* Desktop navigation */}
          <nav className="hidden md:flex md:grow">
            {/* Desktop menu links */}
            <ul className="flex grow justify-end flex-wrap items-center">
              <li>
                <Link
                  href="/about"
                  className={`px-3 lg:px-5 py-2 flex items-center transition duration-150 ease-in-out font-medium text-sm ${
                    isTransparent
                      ? "text-white/90 hover:text-white drop-shadow-sm"
                      : "text-slate-700 hover:text-orange-600"
                  }`}
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/tours"
                  className={`px-3 lg:px-5 py-2 flex items-center transition duration-150 ease-in-out font-medium text-sm ${
                    isTransparent
                      ? "text-white/90 hover:text-white drop-shadow-sm"
                      : "text-slate-700 hover:text-orange-600"
                  }`}
                >
                  Tours
                </Link>
              </li>
              <li className="group relative">
                <Link
                  href="/tours"
                  className={`flex items-center px-3 py-2 transition duration-150 ease-in-out lg:px-5 font-medium text-sm ${
                    isTransparent
                      ? "text-white/90 hover:text-white drop-shadow-sm"
                      : "text-slate-700 hover:text-orange-600"
                  }`}
                  aria-haspopup="true"
                >
                  Destinations
                  <svg
                    className="ml-1 h-4 w-4"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.09 1.032l-4.25 4.51a.75.75 0 01-1.09 0l-4.25-4.51a.75.75 0 01.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </Link>
                <ul className="invisible absolute left-0 top-full z-40 max-h-[70vh] w-64 translate-y-1 overflow-y-auto rounded-2xl border border-slate-200/80 bg-white/95 backdrop-blur-xl py-2 opacity-0 shadow-2xl transition-all duration-150 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                  {destinations.length > 0 ? (
                    destinations.map((destination) => (
                      <li key={destination.id}>
                        <Link
                          href={getTourHref(destination.name)}
                          className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-700"
                        >
                          {destination.name}
                        </Link>
                      </li>
                    ))
                  ) : (
                    <li>
                      <Link
                        href="/tours"
                        className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 hover:text-orange-700"
                      >
                        View all tours
                      </Link>
                    </li>
                  )}
                </ul>
              </li>
              <li>
                <Link
                  href="/contact"
                  className={`px-3 lg:px-5 py-2 flex items-center transition duration-150 ease-in-out font-medium text-sm ${
                    isTransparent
                      ? "text-white/90 hover:text-white drop-shadow-sm"
                      : "text-slate-700 hover:text-orange-600"
                  }`}
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className={`px-3 lg:px-5 py-2 flex items-center transition duration-150 ease-in-out font-medium text-sm ${
                    isTransparent
                      ? "text-white/90 hover:text-white drop-shadow-sm"
                      : "text-slate-700 hover:text-orange-600"
                  }`}
                >
                  FAQ
                </Link>
              </li>
            </ul>
          </nav>

          {/* Enquiry Button - Laptop/Desktop View */}
          <div className="hidden md:flex items-center ml-4 shrink-0">
            <Link
              href="/#inquiry-box"
              onClick={handleEnquiryClick}
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-sm font-medium text-white bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            >
              Enquiry
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              className={`p-2 rounded-lg focus:outline-none transition-colors duration-200 ${
                isMenuOpen || isTransparent
                  ? "text-white hover:bg-white/10"
                  : "text-slate-700 hover:text-slate-900 hover:bg-slate-100"
              }`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16m-7 6h7"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu backdrop overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 top-full bg-slate-950/70 backdrop-blur-sm z-20 md:hidden transition-opacity duration-300 ease-in-out"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Mobile menu panel */}
      <div
        className={`md:hidden bg-slate-950/98 backdrop-blur-2xl border-b border-white/10 shadow-2xl absolute top-full left-0 right-0 z-30 transition-all duration-300 ease-out transform origin-top max-h-[calc(100vh-5rem)] overflow-y-auto ${
          isMenuOpen
            ? "opacity-100 scale-y-100 translate-y-0 pointer-events-auto"
            : "opacity-0 scale-y-95 -translate-y-2 pointer-events-none"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 space-y-4">
          {/* Navigation Links */}
          <nav className="space-y-1">
            {/* About */}
            <Link
              href="/about"
              className="flex items-center justify-between p-3 rounded-xl text-slate-200 hover:text-white hover:bg-white/5 active:bg-white/10 transition-colors group"
              onClick={() => setIsMenuOpen(false)}
            >
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-orange-500/10 text-orange-400 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  <FaCompass className="text-base" />
                </span>
                <div className="text-left">
                  <div className="font-semibold text-sm text-slate-100 group-hover:text-white">
                    About Us
                  </div>
                  <div className="text-xs text-slate-400">Our story, heritage & team</div>
                </div>
              </div>
              <FaChevronRight className="text-xs text-slate-500 group-hover:text-orange-400 transition-colors" />
            </Link>

            {/* Tours */}
            <Link
              href="/tours"
              className="flex items-center justify-between p-3 rounded-xl text-slate-200 hover:text-white hover:bg-white/5 active:bg-white/10 transition-colors group"
              onClick={() => setIsMenuOpen(false)}
            >
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-amber-500/10 text-amber-400 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                  <FaRoute className="text-base" />
                </span>
                <div className="text-left">
                  <div className="font-semibold text-sm text-slate-100 group-hover:text-white">
                    Tour Circuits
                  </div>
                  <div className="text-xs text-slate-400">Golden Triangle, Rajasthan, South India</div>
                </div>
              </div>
              <FaChevronRight className="text-xs text-slate-500 group-hover:text-amber-400 transition-colors" />
            </Link>

            {/* Destinations Accordion */}
            <div className="rounded-xl overflow-hidden">
              <button
                type="button"
                className="flex w-full items-center justify-between p-3 rounded-xl text-slate-200 hover:text-white hover:bg-white/5 active:bg-white/10 transition-colors group"
                aria-expanded={isDestinationsOpen}
                onClick={() => setIsDestinationsOpen(!isDestinationsOpen)}
              >
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-emerald-500/10 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                    <FaMapMarkerAlt className="text-base" />
                  </span>
                  <div className="text-left">
                    <div className="font-semibold text-sm text-slate-100 group-hover:text-white flex items-center gap-2">
                      Destinations
                      <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                        {destinations.length > 0 ? `${destinations.length} Places` : "Explore"}
                      </span>
                    </div>
                    <div className="text-xs text-slate-400">Browse by circuit and region</div>
                  </div>
                </div>
                <FaChevronDown
                  className={`text-xs text-slate-400 transition-transform duration-200 ${
                    isDestinationsOpen ? "rotate-180 text-orange-400" : ""
                  }`}
                />
              </button>

              {isDestinationsOpen && (
                <div className="pl-4 pr-1 py-2 my-1 border-l-2 border-orange-500/40 ml-5 space-y-1 animate-in fade-in duration-200 max-h-60 overflow-y-auto">
                  {destinations.length > 0 ? (
                    destinations.map((destination) => (
                      <Link
                        key={destination.id}
                        href={getTourHref(destination.name)}
                        className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 active:bg-white/15 transition-colors"
                        onClick={() => {
                          setIsMenuOpen(false);
                          setIsDestinationsOpen(false);
                        }}
                      >
                        <span className="truncate">{destination.name}</span>
                        <FaChevronRight className="text-[10px] text-slate-500 shrink-0 ml-2" />
                      </Link>
                    ))
                  ) : (
                    <Link
                      href="/tours"
                      className="block px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10"
                      onClick={() => {
                        setIsMenuOpen(false);
                        setIsDestinationsOpen(false);
                      }}
                    >
                      View all tour circuits →
                    </Link>
                  )}
                </div>
              )}
            </div>

            {/* Contact */}
            <Link
              href="/contact"
              className="flex items-center justify-between p-3 rounded-xl text-slate-200 hover:text-white hover:bg-white/5 active:bg-white/10 transition-colors group"
              onClick={() => setIsMenuOpen(false)}
            >
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-sky-500/10 text-sky-400 group-hover:bg-sky-500 group-hover:text-white transition-colors">
                  <FaPhoneAlt className="text-base" />
                </span>
                <div className="text-left">
                  <div className="font-semibold text-sm text-slate-100 group-hover:text-white">
                    Contact Concierge
                  </div>
                  <div className="text-xs text-slate-400">Speak with our travel architects</div>
                </div>
              </div>
              <FaChevronRight className="text-xs text-slate-500 group-hover:text-sky-400 transition-colors" />
            </Link>

            {/* FAQ */}
            <Link
              href="/faq"
              className="flex items-center justify-between p-3 rounded-xl text-slate-200 hover:text-white hover:bg-white/5 active:bg-white/10 transition-colors group"
              onClick={() => setIsMenuOpen(false)}
            >
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-purple-500/10 text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-colors">
                  <FaQuestionCircle className="text-base" />
                </span>
                <div className="text-left">
                  <div className="font-semibold text-sm text-slate-100 group-hover:text-white">
                    FAQ & Travel Help
                  </div>
                  <div className="text-xs text-slate-400">Visas, best season & vehicle fleet</div>
                </div>
              </div>
              <FaChevronRight className="text-xs text-slate-500 group-hover:text-purple-400 transition-colors" />
            </Link>
          </nav>

          {/* Divider & Actions */}
          <div className="border-t border-white/10 pt-4">
            {/* Quick Contact Actions: WhatsApp & Call */}
            <div className="grid grid-cols-2 gap-2.5 mb-3">
              <a
                href="https://wa.me/919871211186?text=Hello%20Shuk%20Tours,%20I%20would%20like%20to%20plan%20a%20private%20tour%20package."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/25 active:scale-95 transition-all text-xs font-semibold"
              >
                <FaWhatsapp className="text-sm text-emerald-400" />
                <span>WhatsApp</span>
              </a>

              <a
                href="tel:+919871211186"
                className="flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl bg-white/5 border border-white/15 text-slate-200 hover:bg-white/10 active:scale-95 transition-all text-xs font-semibold"
              >
                <FaPhoneAlt className="text-xs text-amber-400" />
                <span>+91 98712 11186</span>
              </a>
            </div>

            {/* Main Plan/Enquiry CTA */}
            <Link
              href="/#inquiry-box"
              className="flex w-full items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-orange-500 via-amber-500 to-red-600 hover:from-orange-600 hover:to-red-700 shadow-lg shadow-orange-600/30 active:scale-[0.98] transition-all"
              onClick={(e) => {
                setIsMenuOpen(false);
                handleEnquiryClick(e);
              }}
            >
              <span>Plan Your Custom Journey</span>
              <FaChevronRight className="text-xs" />
            </Link>

            {/* Govt badge footnote */}
            <div className="flex items-center justify-center gap-1.5 mt-3 text-[11px] text-slate-400 text-center">
              <FaShieldAlt className="text-amber-400 text-xs shrink-0" />
              <span>Govt. of India Recognized Tour Operator</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
