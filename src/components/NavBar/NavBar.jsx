import { useEffect, useState } from "react";
import "./NavBar.css";

const SECCIONES = [
  { id: "proyectos", nombre: "Proyectos" },
  { id: "servicios", nombre: "Servicios" },
  { id: "sobre-mi", nombre: "Sobre mí" },
  { id: "contacto", nombre: "Contacto" },
];

const CV = "/CV/CV Benitez Marcelo Fabricio.pdf";

export default function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [actual, setActual] = useState("");

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 900) setMenuAbierto(false);
    };

    const onKeyDown = (evento) => {
      if (evento.key === "Escape") setMenuAbierto(false);
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // Marca en el menú la sección que se está viendo.
  useEffect(() => {
    const onScroll = () => {
      const limite = window.innerHeight * 0.4;
      const alFinal =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const visibles = SECCIONES.filter(
        ({ id }) => document.getElementById(id)?.getBoundingClientRect().top <= limite,
      );
      setActual(alFinal ? "contacto" : (visibles.at(-1)?.id ?? ""));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const cerrarMenu = () => setMenuAbierto(false);

  return (
    <header className="navbar">
      <nav className="navbar__contenedor" aria-label="Navegación principal">
        <a className="navbar__marca" href="#" aria-label="Ir al inicio">
          <span className="navbar__punto-logo" />
          <span className="navbar__nombre">Fabri Benítez</span>
        </a>

        <ul className="navbar__lista-enlaces">
          {SECCIONES.map(({ id, nombre }) => (
            <li key={id}>
              <a
                className="navbar__enlace"
                href={`#${id}`}
                aria-current={actual === id ? "true" : undefined}
              >
                {nombre}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar__acciones">
          <a className="navbar__boton-cv" href={CV} download>
            Descargar CV
          </a>

          {actual && actual !== "contacto" ? (
            <a className="navbar__boton-contacto" href="#contacto" onClick={cerrarMenu}>
              Hablemos
            </a>
          ) : null}

          <button
            type="button"
            className={`navbar__boton-hamburguesa ${
              menuAbierto ? "navbar__boton-hamburguesa--abierto" : ""
            }`}
            aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuAbierto}
            aria-controls="navbar-menu-mobile"
            onClick={() => setMenuAbierto((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div
        id="navbar-menu-mobile"
        className={`navbar__menu-mobile ${menuAbierto ? "navbar__menu-mobile--abierto" : ""}`}
        inert={!menuAbierto}
      >
        {SECCIONES.map(({ id, nombre }) => (
          <a
            key={id}
            className="navbar__item-mobile"
            href={`#${id}`}
            aria-current={actual === id ? "true" : undefined}
            onClick={cerrarMenu}
          >
            {nombre}
          </a>
        ))}

        <a className="navbar__cv-mobile" href={CV} download onClick={cerrarMenu}>
          Descargar CV
        </a>
      </div>
    </header>
  );
}
