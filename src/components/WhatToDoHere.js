import React from "react";
import experience from "../assets/experience.jpg"; // imagen placeholder

export default function WhatToDoHere() {
  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Imagen */}
        <div className="relative h-[420px] rounded-2xl overflow-hidden shadow-lg">
          <img
            src={experience}
            alt="Experiencias en Fiambalá"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/10"></div>
        </div>

        {/* Texto */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            ¿Qué podés hacer acá?
          </h2>

          <p className="text-gray-600 leading-relaxed mb-4">
            Disfrutar del silencio, recorrer paisajes únicos y conectar con la
            naturaleza sin apuros.
          </p>

          <p className="text-gray-600 leading-relaxed mb-4">
            Desde termas naturales y dunas, hasta caminatas, cielos abiertos y
            noches tranquilas.
          </p>

          <p className="text-gray-600 leading-relaxed">
            Un lugar pensado para descansar, explorar y desconectar.
          </p>
        </div>

      </div>
    </section>
  );
}
