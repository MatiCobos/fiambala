import React from "react";
import {
  FaCoffee,
  FaWater,
  FaSnowflake,
  FaChild,
  FaCar,
  FaFire,
  FaUtensils,
  FaWifi,
  FaShower,
  FaLeaf,
  FaStar,
} from "react-icons/fa";

export default function Services() {
  const services = [
    { name: "Servicio de limpieza (cada 48hs)", icon: <FaStar /> },
    {
      name: "Desayuno (café, mate cocido, té, leche, jugo, pan casero)",
      icon: <FaCoffee />,
    },
    { name: "Agua caliente", icon: <FaWater /> },
    { name: "Aire acondicionado", icon: <FaSnowflake /> },
    { name: "Juegos infantiles", icon: <FaChild /> },
    { name: "Cochera", icon: <FaCar /> },
    { name: "Quincho para eventos", icon: <FaFire /> },
    { name: "Asador por cabaña", icon: <FaFire /> },
    { name: "Bajada al río", icon: <FaWater /> },
    { name: "Wi-Fi", icon: <FaWifi /> },
    { name: "Cocina equipada", icon: <FaUtensils /> },
    { name: "Calefacción", icon: <FaLeaf /> },
  ];

  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <h3 className="text-3xl font-semibold text-center mb-4">
          Servicios incluidos
        </h3>
        <p className="text-center text-gray-500 mb-12 max-w-2xl mx-auto">
          Todas las cabañas cuentan con los siguientes servicios para una
          estadía cómoda y tranquila.
        </p>

        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 
          gap-y-10 gap-x-12 
          max-w-5xl mx-auto">

          {services.map((service) => (
            <li
              key={service.name}
              className="flex items-start gap-4 text-gray-700
              transition-colors duration-300
              hover:text-gray-900"
            >
              <span className="text-primary text-2xl mt-1 flex-shrink-0">
                {service.icon}
              </span>
              <span className="leading-relaxed">{service.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
