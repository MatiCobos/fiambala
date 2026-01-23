export default function WhyChooseUs() {
  const reasons = [
    {
      title: "Tranquilidad real",
      text: "Un entorno natural, silencioso y privado, ideal para desconectar de la rutina.",
    },
    {
      title: "Ubicación privilegiada",
      text: "Cerca del río y de los principales atractivos de Fiambalá.",
    },
    {
      title: "Atención personalizada",
      text: "Te acompañamos antes y durante tu estadía para que solo te ocupes de disfrutar.",
    },
  ];

  return (
    <section className="py-20 px-6 bg-gray-50">
      <div className="max-w-5xl mx-auto text-center">
        <h3 className="text-3xl font-bold mb-4">¿Por qué elegirnos?</h3>

        <p className="text-gray-600 mb-12 max-w-xl mx-auto">
          Un espacio pensado para descansar, conectar con la naturaleza y
          disfrutar sin apuros.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((item, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-sm">
              <div className="w-10 h-1 bg-primary mx-auto mb-6 rounded-full" />

              <h4 className="text-lg font-semibold mb-3">{item.title}</h4>

              <p className="text-gray-600 text-sm leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
