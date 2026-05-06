"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Car } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Ana Sayfa", path: "/" },
    { name: "Filomuz", path: "/filomuz" },
    { name: "Hakkımızda", path: "/hakkimizda" },
    { name: "Blog", path: "/blog" },
    { name: "İletişim", path: "/iletisim" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass py-4" : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
        <Link href="/" className="flex items-center space-x-2 group">
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center border border-primary/30 group-hover:bg-primary/20 transition-colors">
            <Car className="text-primary w-6 h-6" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-white">
            Velora <span className="text-primary">Rent</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          <ul className="flex space-x-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.path}
                  className="text-gray-300 hover:text-white hover:text-shadow-sm transition-colors text-sm font-medium tracking-wide"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/filomuz"
            className="bg-white/10 hover:bg-white/20 text-white px-6 py-2.5 rounded-full backdrop-blur-md border border-white/10 transition-all duration-300 font-medium text-sm hover:scale-105"
          >
            Hemen Kirala
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-carbon-200 border-b border-white/10 shadow-2xl md:hidden"
          >
            <ul className="flex flex-col p-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/filomuz"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block mt-4 text-center bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-xl transition-colors font-medium"
                >
                  Hemen Kirala
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
