import React from "react";
import placeholder from "../assets/placeholder.jpg";
import logo from "../assets/logo.png";
import Navbar from "./Navbar";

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
      {/* Navbar transparente */}
      <Navbar />

      {/* Overlay para mejorar legibilidad */}
      <div className="absolute inset-0 bg-black bg-opacity-25"></div>

      {/* Contenido centrado */}
      <div className="absolute inset-0 flex flex-col justify-center items-center px-4 sm:px-8 text-center">
        <img
          src={logo}
          alt="Logo Cabañas Fiambalá"
          className="w-40 sm:w-64 h-40 sm:h-64 mb-4 sm:mb-6"
        />
        <h1 className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-3 sm:mb-4 max-w-2xl sm:max-w-xl mx-auto">
          Bienvenido a Cabañas Fiambalá
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-white max-w-md sm:max-w-xl mx-auto">
          Descubrí la tranquilidad del norte de Catamarca y disfrutá de un entorno único.
        </p>
      </div>
    </section>
  );
}
