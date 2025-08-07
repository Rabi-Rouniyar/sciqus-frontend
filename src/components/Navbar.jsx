import React, { useState } from "react";
import SimpleCarousel from "../components/SimpleCarousel";
import ContainerTextBlock from "../components/ContainerTextBlock";
import ArrowSlider from "../components/ArrowSlider";
import ContainerStaticContent from "../components/ContainerStaticContent";
import ContainerButtons from "../components/ContainerButtons";
import AnimatedSlider from "../components/AnimatedSlider";

const NAV_HEIGHT = 70; // px (match h-[70px] in Tailwind)
const SIDEBAR_TAILWIND_WIDTH = "md:ml-64"; // 16rem => 64 (Tailwind width unit)

export default function NavbarWithSidebar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const sidebarLinks = [
    { label: "Home", href: "#" },
    { label: "Services", href: "#" },
    { label: "Portfolio", href: "#" },
    { label: "Pricing", href: "#" },
    { label: "Dashboard", href: "#" },
    { label: "Projects", href: "#" },
    { label: "Team", href: "#" },
    { label: "Reports", href: "#" },
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* ---------------------------
           Fixed Desktop Sidebar
           --------------------------- */}
      <aside
        className="hidden md:flex flex-col fixed top-0 left-0 h-full w-64 
                   bg-gradient-to-b from-slate-800 to-slate-900 text-white p-6 shadow-lg z-40"
      >
        <h2 className="text-lg font-semibold mb-6 border-b border-white/20 pb-2">
          Navigation
        </h2>
        <ul className="space-y-4">
          {sidebarLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="hover:text-blue-400 transition block">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </aside>

      {/* ---------------------------
           Fixed Top Navbar
           --------------------------- */}
      <nav
        className={`fixed top-0 left-0 w-full md:left-0 md:ml-0 
                    h-[70px] flex items-center justify-between 
                    bg-gradient-to-r from-slate-800 to-slate-900 text-white px-6 shadow z-50`}
        style={{ height: `${NAV_HEIGHT}px` }}
      >
        {/* left group: hamburger (mobile) and title */}
        <div className="flex items-center gap-4">
          {/* Hamburger shows only on mobile */}
          <button
            aria-label="Toggle menu"
            type="button"
            className="inline-block md:hidden active:scale-90 transition"
            onClick={() => setIsMobileMenuOpen((s) => !s)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="#fff" viewBox="0 0 30 30">
              <path d="M3 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2zm0 7a1 1 0 1 0 0 2h24a1 1 0 1 0 0-2z" />
            </svg>
          </button>

          <span className="text-xl font-semibold tracking-wide">MyCompany</span>
        </div>

        {/* CTA */}
        <button className="bg-white hover:bg-gray-100 text-black text-sm font-semibold active:scale-95 transition-all w-40 h-11 rounded-full shadow">
          Get Started
        </button>
      </nav>

      {/* ---------------------------
           Mobile Sidebar (slides in under navbar)
           --------------------------- */}
      <div
        className={`fixed left-0 md:hidden w-64 bg-gradient-to-b from-slate-800 to-slate-900 shadow-lg transition-transform duration-300 z-50
          ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"}`}
        style={{
          top: `${NAV_HEIGHT}px`,
          height: `calc(100% - ${NAV_HEIGHT}px)`,
        }}
      >
        <nav className="p-4">
          <ul className="space-y-4 text-white">
            {sidebarLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="block text-sm hover:text-blue-400"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* ---------------------------
           MAIN CONTENT
           - mt-[NAV_HEIGHT] ensures content begins directly under the navbar
           - md:ml-64 moves content to the right of the fixed sidebar on desktop
           --------------------------- */}
      <main
        className={`p-6 mt-[70px] ${SIDEBAR_TAILWIND_WIDTH}`}
        style={{
          // on desktop, the sidebar is 16rem (w-64), so md:ml-64 will offset content.
          // mt-[70px] ensures content sits exactly beneath the fixed navbar (no big gap).
        }}
      >
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Welcome to MyCompany</h1>
        <p className="text-slate-600 mb-6">
          Content starts right below the navbar and to the right of the sidebar on desktop.
        </p>

        {/* ---------------------------
             GRID: place your six containers here
             responsive — 1 col (sm), 2 col (md), 3 col (lg)
             You can adjust classes to match your exact design.
             --------------------------- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Container 1 */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="font-semibold mb-3">Container 1 — Carousel</h3>
            <SimpleCarousel />
          </div>

          {/* Container 2 */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="font-semibold mb-3">Container 2 — Info</h3>
            <ContainerTextBlock />
          </div>

          {/* Container 3 */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="font-semibold mb-3">Container 3 — Slider</h3>
            <ArrowSlider />
          </div>

          {/* Container 4 */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="font-semibold mb-3">Container 4 — Static</h3>
            <ContainerStaticContent />
          </div>

          {/* Container 5 */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="font-semibold mb-3">Container 5 — Actions</h3>
            <ContainerButtons />
          </div>

          {/* Container 6 */}
          <div className="bg-white rounded-lg p-4 shadow-sm">
            <h3 className="font-semibold mb-3">Container 6 — Animated</h3>
            <AnimatedSlider />
          </div>
        </div>
      </main>
    </div>
  );
}
