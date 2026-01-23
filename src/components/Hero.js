import React from "react";
import placeholder from "../assets/placeholder.jpg";
import logo from "../assets/logo.png";
import Navbar from "./Navbar";
import { FaChevronDown } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center"
      style={{
        backgroundImage: `url(${placeholder})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Navbar */}
      <Navbar />

      {/* Overlay degradado */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/40"></div>

      {/* Contenido */}
      <div className="relative z-10 flex flex-col items-center text-center px-6">
        <img
          src={logo}
          alt="Logo Cabañas Fiambalá"
          className="
            w-40 sm:w-56 h-40 sm:h-56 mb-6
            animate-fade-up
          "
        />

        <h1
          className="
            text-3xl sm:text-4xl md:text-5xl lg:text-6xl
            font-bold text-white mb-4
            animate-fade-up
            [animation-delay:150ms]
          "
        >
          Bienvenido a Cabañas Fiambalá
        </h1>

        <p
          className="
            text-base sm:text-lg md:text-xl
            text-white/90 max-w-xl
            animate-fade-up
            [animation-delay:300ms]
          "
        >
          Descubrí la tranquilidad del norte de Catamarca
          <br className="hidden sm:block" />y disfrutá de un entorno único.
        </p>

        {/* CTA genérico */}
        <button
          className="
          mt-6 sm:mt-8 md:mt-10
          px-8 py-3
          border border-white/80
          text-white font-medium
          rounded-md
          backdrop-blur-[1px]
          hover:bg-white/10 hover:border-white
          transition
          "
        >
          Consultar disponibilidad
        </button>
      </div>

      {/* Scroll hint – solo desktop */}
      <div className="hidden md:block absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70">
        <FaChevronDown className="text-lg animate-bounce" />
      </div>
    </section>
  );
}
