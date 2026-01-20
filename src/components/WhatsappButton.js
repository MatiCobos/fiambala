import React from "react";
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsappButton() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg flex items-center justify-center transition transform animate-bounce-slow"
        title="WhatsApp"
      >
        <FaWhatsapp size={28} />
      </button>
    </div>
  );
}
