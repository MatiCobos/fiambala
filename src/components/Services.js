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
    { name: "Desayuno (café, mate cocido, té, leche, jugo, pan casero)", icon: <FaCoffee /> },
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
        <h3 className="text-3xl font-bold text-center mb-12">
          Servicios incluidos en todas las cabañas
        </h3>

        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <li
              key={service.name}
              className="flex flex-col md:flex-row items-center md:items-start justify-center md:justify-start space-y-2 md:space-y-0 md:space-x-4 text-gray-700"
            >
              <span className="text-yellow-500 text-3xl flex-shrink-0">{service.icon}</span>
              <span className="text-center md:text-left">{service.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
