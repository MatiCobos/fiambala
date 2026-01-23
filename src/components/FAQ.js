export default function FAQ() {
  const faqs = [
    {
      q: "¿Cómo se realizan las reservas?",
      a: "Las reservas se gestionan directamente por WhatsApp para una atención personalizada."
    },
    {
      q: "¿Aceptan mascotas?",
      a: "Consultanos por WhatsApp para confirmar disponibilidad y condiciones."
    },
    {
      q: "¿Cuáles son los horarios de check-in y check-out?",
      a: "Check-in a partir de las 14:00 hs y check-out hasta las 10:00 hs."
    },
    {
      q: "¿Qué medios de pago aceptan?",
      a: "Aceptamos efectivo y transferencias bancarias."
    }
  ];

  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-5xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-10">
          Preguntas frecuentes
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {faqs.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-sm"
            >
              <h4 className="font-semibold text-lg mb-2">
                {item.q}
              </h4>
              <p className="text-gray-600 text-sm leading-relaxed">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
