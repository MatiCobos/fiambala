import React from "react";
import placeholder from "../assets/placeholder.jpg";
import { useEffect, useRef, useState } from "react";

export default function Cabins() {
  function useInView(options = {}) {
    const ref = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.disconnect();
          }
        },
        { threshold: 0.2, ...options },
      );

      if (ref.current) observer.observe(ref.current);

      return () => observer.disconnect();
    }, []);

    return [ref, isVisible];
  }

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

  const [sectionRef, isVisible] = useInView();

  return (
    <section
      ref={sectionRef}
      className={`py-16 px-6 md:px-12 bg-gray-50
      transition-all duration-700
  ${
    isVisible
      ? "md:opacity-100 md:translate-y-0"
      : "md:opacity-0 md:translate-y-12"
  }
  `}
    >
      <div className="text-center mb-12">
        <h3
          className={`text-3xl md:text-4xl font-bold inline-block relative
          transition-opacity duration-700
          ${isVisible ? "md:opacity-100" : "md:opacity-0"}
    `}
        >
          Nuestras Cabañas
          {/* underline */}
          <span
            className={`absolute left-0 -bottom-2 h-[2px] w-full bg-primary origin-left
            ${isVisible ? "md:animate-underline-reveal" : ""}
      `}
          />
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cabins.map((cabin, index) => (
          <div
            key={cabin.id}
            className={`relative group rounded-xl overflow-hidden cursor-pointer
            transition-all duration-700
          ${
            isVisible
              ? "md:opacity-100 md:translate-y-0"
              : "md:opacity-0 md:translate-y-12"
          }
  `}
            style={{ transitionDelay: isVisible ? `${index * 150}ms` : "0ms" }}
          >
            <img
              src={cabin.image}
              alt={cabin.name}
              className="w-full h-64 md:h-80 object-cover 
                transition-all duration-700 
                group-hover:scale-110 group-hover:blur-[1px]"
            />

            {/* Overlay */}
            <div
              className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center 
              text-center opacity-0 group-hover:opacity-100 
              translate-y-6 group-hover:translate-y-0 
              transition-all duration-500 px-4"
            >
              <h4 className="text-white font-semibold text-xl md:text-2xl mb-2">
                {cabin.name}
              </h4>
              <p className="text-white text-sm md:text-base">
                {cabin.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
