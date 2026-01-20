import React from "react";

export default function Contact() {
  return (
    <section
      className="relative py-16 px-8"
      id="contacto"
      style={{
        backgroundImage: "url('/assets/hero-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Fondo blur */}
      <div className="absolute inset-0 bg-white/20 backdrop-blur-md"></div>

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 text-gray-800">
        {/* Formulario */}
        <div className="bg-white/30 backdrop-blur-sm p-8 rounded-xl shadow-lg">
          <h3 className="text-3xl font-bold mb-6">Enviar consulta</h3>
          <form className="flex flex-col space-y-4">
            <input
              type="text"
              placeholder="Nombre"
              className="border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 bg-white/80"
            />
            <input
              type="email"
              placeholder="Email"
              className="border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 bg-white/80"
            />
            <textarea
              placeholder="Mensaje"
              rows={5}
              className="border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 resize-none bg-white/80"
            />
            <button
              type="button"
              className="bg-yellow-500 text-white font-semibold py-2 rounded-md hover:bg-yellow-600 transition"
            >
              Enviar consulta
            </button>
          </form>
        </div>

        {/* Información de contacto */}
        <div className="bg-white/30 backdrop-blur-sm p-8 rounded-xl shadow-lg flex flex-col justify-center space-y-4">
          <h3 className="text-3xl font-bold mb-4">Información de contacto</h3>
          <p>
            <strong>Teléfono:</strong> +54 9 3834 123456
          </p>
          <p>
            <strong>Email:</strong> info@cabanasfiambala.com
          </p>
          <p>
            <strong>WhatsApp:</strong> +54 9 3834 654321
          </p>
          <p>
            <strong>Horario de atención:</strong> Lunes a Domingo, 9:00 - 20:00
          </p>
        </div>
      </div>
    </section>
  );
}
