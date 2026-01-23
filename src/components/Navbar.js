import React, { useState, useEffect } from "react";
import logo from "../assets/logo.png";
import { Transition } from "@headlessui/react";

export default function Navbar() {
  const leftLinks = ["Inicio", "Cabañas", "Servicios"];
  const rightLinks = ["Ubicación", "Contacto", "Reservas"];

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Color dinámico para links desktop
  const desktopLinkColor = scrolled ? "text-black" : "text-white";
  const mobileIconColor = scrolled ? "text-black" : "text-white";

  return (
    <nav
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/10 backdrop-blur-md" : "bg-white/0 backdrop-blur-0"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-20 relative">
        {/* Links izquierda */}
        <div
          className={`hidden md:flex space-x-6 font-semibold ${desktopLinkColor}`}
        >
          {leftLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="hover:text-yellow-300 transition-colors duration-300"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Logo centrado */}
        <div className="absolute left-1/2 transform -translate-x-1/2">
          <img
            src={logo}
            alt="Logo Cabañas Fiambalá"
            className="w-16 h-16 md:w-20 md:h-20"
          />
        </div>

        {/* Links derecha */}
        <div
          className={`hidden md:flex space-x-6 font-semibold ${desktopLinkColor}`}
        >
          {rightLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="hover:text-yellow-300 transition-colors duration-300"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Botón hamburguesa mobile */}
        <div className="md:hidden z-50">
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="focus:outline-none"
          >
            <svg
              className={`w-8 h-8 transition-colors duration-300 ${mobileIconColor}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Menú mobile con animación */}
      <Transition
        show={menuOpen}
        enter="transition duration-300 ease-out"
        enterFrom="opacity-0 -translate-y-6"
        enterTo="opacity-100 translate-y-0"
        leave="transition duration-200 ease-in"
        leaveFrom="opacity-100 translate-y-0"
        leaveTo="opacity-0 -translate-y-6"
      >
        <div className="md:hidden bg-black/70 backdrop-blur-md px-6 py-6 space-y-4 text-center rounded-b-lg">
          {leftLinks.concat(rightLinks).map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="block text-white font-semibold hover:text-yellow-300 transition-colors duration-300"
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
        </div>
      </Transition>
    </nav>
  );
}
