export default function Location() {
  return (
    <section className="py-24 px-6">
      <h3 className="text-2xl font-semibold text-center mb-10">
        Ubicación
      </h3>
      <div className="flex justify-center">
        <iframe
          title="Fiambalá, Catamarca"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3387.733!2d-67.572!3d-27.630!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjfCsDM3JzQxLjAiUyA2N8KwMzQnMzAuOCJX!5e0!3m2!1ses!2sar!4v1696600000000!5m2!1ses!2sar"
          width="600"
          height="450"
          className="border-0 w-full max-w-3xl h-96"
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </section>
  );
}
