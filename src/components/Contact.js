import React from "react";

export default function Contact() {
  return (
    <section
      className="relative py-20 px-6 bg-gray-50"
      id="contacto"
      style={{
        backgroundImage: "url('/assets/hero-bg.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Fondo blur */}
      <div className="absolute inset-0 bg-white/20 backdrop-blur-md"></div>

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-stretch text-gray-800">
        {/* Formulario */}
        <div className="bg-white/30 backdrop-blur-sm p-8 rounded-xl shadow-lg flex flex-col h-full">
          <h3 className="text-3xl font-bold mb-6 text-center">
            Enviar consulta
          </h3>

          <form className="flex flex-col space-y-4 flex-grow">
            <input
              type="text"
              placeholder="Nombre"
              className="border border-gray-300 rounded-md px-4 py-2
              focus:outline-none focus:border-primary bg-white"
            />
            <input
              type="email"
              placeholder="Email"
              className="border border-gray-300 rounded-md px-4 py-2
              focus:outline-none focus:border-primary bg-white"
            />
            <textarea
              placeholder="Mensaje"
              rows={5}
              className="border border-gray-300 rounded-md px-4 py-2
              focus:outline-none focus:border-primary bg-white resize-none"
            />

            {/* empuja el botón abajo */}
            <div className="pt-4 mt-auto">
              <button
                type="button"
                className="w-full bg-primary text-white font-medium py-2.5 rounded-md
                hover:opacity-90 transition"
              >
                Enviar consulta
              </button>
            </div>
          </form>
        </div>

{/* Información de contacto */}
<div className="bg-white/30 backdrop-blur-sm p-8 rounded-xl shadow-lg flex flex-col h-full">
  <h3 className="text-3xl font-bold text-center">
    Información de contacto
  </h3>

  <div className="mt-8 flex flex-col space-y-6 text-gray-700">

    <p><strong>Teléfono:</strong> +54 9 3834 123456</p>
    <p><strong>Email:</strong> info@cabanasfiambala.com</p>
    <p><strong>WhatsApp:</strong> +54 9 3834 654321</p>
    <p>
      <strong>Horario de atención:</strong> Lunes a Domingo, 9:00 - 20:00
    </p>
  </div>
</div>



      </div>
    </section>
  );
}
