import { FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col items-center space-y-4">
        
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Cabañas Fiambalá. Todos los derechos reservados.
        </p>

        {/* chivo */}
        <a
          href="https://github.com/MatiCobos"
          target="_blank"
          rel="noopener noreferrer"
          className="
            flex items-center gap-2 text-xs
            underline underline-offset-4
            text-white/80 hover:text-white
            transition
          "
        >
          <FaGithub className="text-sm" />
          <span>Created by Matias Cobos</span>
        </a>

      </div>
    </footer>
  );
}
