"use client";

import Link from "next/link";
import { useState, useEffect, useRef, useCallback } from "react";
import { Menu, X, Phone, ChevronDown, ChevronRight, Mail } from "lucide-react";
import { NAV_LINKS, SITE } from "@/lib/data";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Derive whether the header should appear "solid" (white bg, dark text)
  const solid = scrolled || isOpen;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close mobile menu on Escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        setActiveDropdown(null);
        setMobileExpanded(null);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const toggleDropdown = useCallback((label: string) => {
    setActiveDropdown((prev) => (prev === label ? null : label));
  }, []);

  const toggleMobileSection = useCallback((label: string) => {
    setMobileExpanded((prev) => (prev === label ? null : label));
  }, []);

  const closeMobileMenu = useCallback(() => {
    setIsOpen(false);
    setMobileExpanded(null);
  }, []);

  return (
    <>
      {/* Skip to main content — a11y */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-yellow-400 focus:text-slate-900 focus:font-bold focus:rounded-lg"
      >
        Skip to main content
      </a>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${solid
          ? "bg-white/95 backdrop-blur-md shadow-lg shadow-blue-900/8 py-2"
          : "bg-transparent py-4"
          }`}
        role="banner"
      >


        <div className="max-w-7xl mx-auto px-6" ref={dropdownRef}>
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="relative flex items-center shrink-0" onClick={closeMobileMenu}>
              {/* Normal logo — visible when scrolled / solid header */}
              <Image
                src="/Logo.png"
                alt="Akshar Visa Immigration"
                width={160}
                height={56}
                className={`h-12 w-auto object-contain transition-opacity duration-300 ${solid ? "opacity-100" : "opacity-0"}`}
                priority
              />
              {/* White logo — visible on transparent hero */}
              <Image
                src="/Logo.png"
                alt=""
                width={160}
                height={56}
                aria-hidden="true"
                className={`absolute inset-0 h-12 w-auto object-contain brightness-0 invert transition-opacity duration-300 ${solid ? "opacity-0" : "opacity-100"}`}
              />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {NAV_LINKS.map((link) =>
                link.children ? (
                  <div key={link.label} className="relative">
                    <button
                      onClick={() => toggleDropdown(link.label)}
                      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleDropdown(link.label); } }}
                      aria-expanded={activeDropdown === link.label}
                      aria-haspopup="true"
                      className={`flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${scrolled
                        ? "text-slate-700 hover:text-blue-700 hover:bg-blue-50"
                        : "text-white/90 hover:text-white hover:bg-white/10"
                        }`}
                    >
                      {link.label}
                      <ChevronDown
                        size={14}
                        aria-hidden="true"
                        className={`transition-transform duration-200 ${activeDropdown === link.label ? "rotate-180" : ""
                          }`}
                      />
                    </button>
                    <AnimatePresence>
                      {activeDropdown === link.label && (
                        <motion.div
                          initial={{ opacity: 0, y: -8, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -8, scale: 0.96 }}
                          transition={{ duration: 0.18, ease: "easeOut" }}
                          className="absolute top-full left-0 mt-2 w-56 bg-white rounded-2xl shadow-xl shadow-blue-900/15 border border-slate-100 overflow-hidden z-50"
                          role="menu"
                        >
                          {link.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              role="menuitem"
                              onClick={() => setActiveDropdown(null)}
                              className="block px-4 py-3 text-sm text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors focus-visible:bg-blue-50 focus-visible:text-blue-700 focus-visible:outline-none"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${scrolled
                      ? "text-slate-700 hover:text-blue-700 hover:bg-blue-50"
                      : "text-white/90 hover:text-white hover:bg-white/10"
                      }`}
                  >
                    {link.label}
                  </Link>
                )
              )}
              <Link
                href="/contact"
                className="ml-3 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-xl shadow-md transition-all hover:shadow-blue-600/30 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400"
              >
                Free Consultation
              </Link>
            </nav>

            {/* Mobile menu toggle */}
            <button
              onClick={() => {
                setIsOpen(!isOpen);
                if (isOpen) setMobileExpanded(null);
              }}
              className={`lg:hidden p-2 rounded-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 ${solid
                ? "text-slate-700 hover:bg-slate-100"
                : "text-white hover:bg-white/10"
                }`}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              <AnimatePresence mode="wait" initial={false}>
                {isOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="block"
                  >
                    <X size={22} aria-hidden="true" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="block"
                  >
                    <Menu size={22} aria-hidden="true" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile nav — animated slide-down */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              className="lg:hidden overflow-hidden"
            >
              <div className="bg-white border-t border-slate-100 shadow-xl max-h-[calc(100vh-80px)] overflow-y-auto">
                <nav className="px-5 pt-3 pb-5" aria-label="Mobile navigation">
                  {/* Nav items */}
                  <div className="space-y-0.5">
                    {NAV_LINKS.map((link, i) => (
                      <motion.div
                        key={link.label}
                        initial={{ opacity: 0, x: -16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.25, delay: i * 0.04 }}
                      >
                        {link.children ? (
                          /* Expandable section */
                          <div>
                            <button
                              onClick={() => toggleMobileSection(link.label)}
                              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-[15px] font-semibold transition-colors ${mobileExpanded === link.label
                                ? "text-blue-700 bg-blue-50"
                                : "text-slate-800 hover:bg-slate-50"
                                }`}
                            >
                              {link.label}
                              <motion.span
                                animate={{ rotate: mobileExpanded === link.label ? 90 : 0 }}
                                transition={{ duration: 0.2 }}
                              >
                                <ChevronRight size={16} aria-hidden="true" />
                              </motion.span>
                            </button>
                            <AnimatePresence>
                              {mobileExpanded === link.label && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  transition={{ duration: 0.25, ease: "easeInOut" }}
                                  className="overflow-hidden"
                                >
                                  <div className="ml-3 pl-3 border-l-2 border-blue-100 space-y-0.5 py-1">
                                    {link.children.map((child, j) => (
                                      <motion.div
                                        key={child.href}
                                        initial={{ opacity: 0, x: -8 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.2, delay: j * 0.03 }}
                                      >
                                        <Link
                                          href={child.href}
                                          onClick={closeMobileMenu}
                                          className="block px-4 py-2.5 text-sm text-slate-600 hover:text-blue-700 hover:bg-blue-50/60 rounded-lg transition-colors"
                                        >
                                          {child.label}
                                        </Link>
                                      </motion.div>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ) : (
                          /* Simple link */
                          <Link
                            href={link.href}
                            onClick={closeMobileMenu}
                            className="block px-4 py-3 rounded-xl text-[15px] font-semibold text-slate-800 hover:text-blue-700 hover:bg-slate-50 transition-colors"
                          >
                            {link.label}
                          </Link>
                        )}
                      </motion.div>
                    ))}
                  </div>

                  {/* Divider */}
                  <div className="my-4 border-t border-slate-100" />

                  {/* CTA + contact info */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.2 }}
                    className="space-y-3"
                  >
                    <Link
                      href="/contact"
                      onClick={closeMobileMenu}
                      className="block w-full text-center px-5 py-3.5 bg-blue-600 text-white text-sm font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
                    >
                      Free Consultation
                    </Link>
                    <div className="flex items-center gap-3 px-4">
                      <a
                        href={`tel:${SITE.phone1.replace(/\s/g, "")}`}
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-blue-700 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
                      >
                        <Phone size={14} aria-hidden="true" />
                        Call us
                      </a>
                      <a
                        href={`mailto:${SITE.email}`}
                        className="flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-blue-700 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors"
                      >
                        <Mail size={14} aria-hidden="true" />
                        Email
                      </a>
                    </div>
                  </motion.div>
                </nav>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
