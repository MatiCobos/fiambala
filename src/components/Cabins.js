import React from "react";
import placeholder from "../assets/placeholder.jpg";

export default function Cabins() {
  const cabins = [
    {
      id: 1,
      name: "Cabaña 1",
      description: "Perfecta para descansar y disfrutar de Fiambalá.",
      image: placeholder,
    },
    {
      id: 2,
      name: "Cabaña 2",
      description: "Disfrutá de un entorno único y tranquilidad absoluta.",
      image: placeholder,
    },
    {
      id: 3,
      name: "Cabaña 3",
      description: "Ideal para parejas o familias pequeñas.",
      image: placeholder,
    },
  ];

  return (
    <section className="py-16 px-6 md:px-12 bg-gray-50">
      <h3 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Nuestras Cabañas
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cabins.map((cabin) => (
          <div
            key={cabin.id}
            className="relative group rounded-lg overflow-hidden cursor-pointer"
          >
            <img
              src={cabin.image}
              alt={cabin.name}
              className="w-full h-64 md:h-80 object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black bg-opacity-30 flex flex-col justify-center items-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-4">
              <h4 className="text-white font-semibold text-xl md:text-2xl mb-2">
                {cabin.name}
              </h4>
              <p className="text-white text-sm md:text-base">{cabin.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
