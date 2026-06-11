import { useState } from "react";
import { FaSun, FaMoon, FaBars, FaTimes } from "react-icons/fa";

export default function Navbar({ darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Expertise", href: "#expertise" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Contact & Resume", href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 z-50 w-full border-b backdrop-blur-md transition-all duration-300 ${
        darkMode
          ? "bg-slate-950/90 border-slate-800"
          : "bg-white/90 border-gray-200"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <a
          href="#home"
          className="text-3xl font-extrabold tracking-widest text-cyan-400"
        >
          SE
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <div
            className={`flex items-center gap-6 text-sm font-medium md:text-base ${
              darkMode ? "text-white" : "text-gray-900"
            }`}
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="transition duration-300 hover:text-cyan-400"
              >
                {link.name}
              </a>
            ))}
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex h-12 w-12 items-center justify-center rounded-full bg-cyan-500 text-white transition duration-300 hover:scale-110"
          >
            {darkMode ? <FaSun size={20} /> : <FaMoon size={20} />}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500 text-white"
          >
            {darkMode ? <FaSun size={16} /> : <FaMoon size={16} />}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`text-2xl ${
              darkMode ? "text-white" : "text-gray-900"
            }`}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className={`md:hidden border-t ${
            darkMode
              ? "bg-slate-950 border-slate-800"
              : "bg-white border-gray-200"
          }`}
        >
          <div className="flex flex-col px-6 py-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`py-3 transition duration-300 hover:text-cyan-400 ${
                  darkMode ? "text-white" : "text-gray-900"
                }`}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}