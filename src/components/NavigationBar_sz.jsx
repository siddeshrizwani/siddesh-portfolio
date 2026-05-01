// src/components/NavigationBar_sz.jsx
import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const NavigationBar_sz = ({ navigationItems_sz }) => {
  const [scrollProg_sz, setScrollProg_sz] = useState(0);
  const [activeNode_sz, setActiveNode_sz] = useState("");
  const [isMobileMenuOpen_sz, setIsMobileMenuOpen_sz] = useState(false);

  // Scroll Progress Tracker
  useEffect(() => {
    const computeScroll_sz = () => {
      const currentScroll_sz = window.scrollY;
      const totalHeight_sz =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProg_sz(currentScroll_sz / totalHeight_sz);
    };

    window.addEventListener("scroll", computeScroll_sz);
    return () => window.removeEventListener("scroll", computeScroll_sz);
  }, []);

  // Active Section Observer
  useEffect(() => {
    const visibilityObserver_sz = new IntersectionObserver(
      (entries_sz) => {
        entries_sz.forEach((entry_sz) => {
          if (entry_sz.isIntersecting) {
            setActiveNode_sz(entry_sz.target.id);
          }
        });
      },
      { threshold: 0.4 },
    );

    navigationItems_sz.forEach((item_sz) => {
      const domNode_sz = document.getElementById(item_sz.toLowerCase());
      if (domNode_sz) visibilityObserver_sz.observe(domNode_sz);
    });

    return () => visibilityObserver_sz.disconnect();
  }, [navigationItems_sz]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen_sz) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen_sz]);

  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-lg border-b border-gray-100 z-50 transition-all duration-300">
      {/* Scroll Progress Indicator */}
      <div
        className="absolute bottom-0 left-0 h-[3px] bg-sz_brand origin-left transition-transform duration-100 ease-out z-50"
        style={{ transform: `scaleX(${scrollProg_sz})`, width: "100%" }}
      />

      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center relative z-50">
        {/* Brand Ident */}
        <a
          href="#home"
          onClick={() => setIsMobileMenuOpen_sz(false)}
          className="flex items-center gap-3 font-bold text-sz_dark text-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-sz_brand rounded-lg px-2 py-1"
        >
          <div className="w-8 h-8 rounded-full bg-sz_brand text-white flex items-center justify-center text-sm shadow-md shadow-blue-500/20">
            SR
          </div>
          Siddesh Rizwani
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex gap-6 text-sm font-semibold">
          {navigationItems_sz.map((link_sz) => {
            const linkId_sz = link_sz.toLowerCase();
            const isCurrentlyActive_sz = activeNode_sz === linkId_sz;

            return (
              <a
                key={link_sz}
                href={`#${linkId_sz}`}
                className={`relative px-2 py-1 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-sz_brand rounded-md
                  ${isCurrentlyActive_sz ? "text-sz_brand" : "text-gray-500 hover:text-sz_dark"}
                `}
              >
                {link_sz}
                {isCurrentlyActive_sz && (
                  <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-sz_brand rounded-full" />
                )}
              </a>
            );
          })}
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          className="md:hidden p-2 text-gray-600 hover:text-sz_brand transition-colors focus:outline-none bg-gray-50 rounded-lg border border-gray-100"
          onClick={() => setIsMobileMenuOpen_sz(!isMobileMenuOpen_sz)}
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen_sz ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu Dropdown Overlay */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl border-b border-gray-100 shadow-xl transition-all duration-300 ease-in-out origin-top ${
          isMobileMenuOpen_sz
            ? "opacity-100 scale-y-100 translate-y-0"
            : "opacity-0 scale-y-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="flex flex-col px-6 py-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {navigationItems_sz.map((link_sz) => {
            const linkId_sz = link_sz.toLowerCase();
            const isCurrentlyActive_sz = activeNode_sz === linkId_sz;

            return (
              <a
                key={link_sz}
                href={`#${linkId_sz}`}
                onClick={() => setIsMobileMenuOpen_sz(false)}
                className={`text-lg font-bold p-4 rounded-xl transition-colors flex items-center justify-between
                  ${isCurrentlyActive_sz ? "bg-blue-50 text-sz_brand" : "text-gray-600 hover:bg-gray-50"}
                `}
              >
                {link_sz}
                {isCurrentlyActive_sz && (
                  <span className="w-2 h-2 bg-sz_brand rounded-full"></span>
                )}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default NavigationBar_sz;
