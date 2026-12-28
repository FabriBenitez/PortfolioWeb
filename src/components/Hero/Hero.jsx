import "./Hero.css";
import FotoPerfil from "../../assets/foto-perfil.webp";

const CV = "/CV/CV Benitez Marcelo Fabricio.pdf";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-titulo">
      <div className="hero__contenedor">
        <div className="hero__contenido">
          <p className="hero__eyebrow">Analista programador freelance</p>

          <h1 id="hero-titulo" className="hero__titulo">
            Fabricio
            <span> Benítez</span>
          </h1>

          <p className="hero__rol">
            Convierto procesos desordenados en sistemas web simples de usar.
          </p>

          <p className="hero__descripcion">
            Tiendas online, paneles de gestión y herramientas internas. Me ocupo
            de todo el recorrido: entender el problema, diseñar la solución,
            programarla y dejarla funcionando.
          </p>

          <div className="hero__acciones">
            <a className="hero__boton hero__boton--primario" href="#proyectos">
              Ver proyectos
            </a>
            <a className="hero__boton hero__boton--fantasma" href="#contacto">
              Hablemos
            </a>
            <a className="hero__boton hero__boton--simple" href={CV} download>
              Descargar CV
            </a>
          </div>
        </div>

        <aside className="hero__perfil" aria-label="Perfil de Fabricio">
          <p className="hero__nombre-fondo" aria-hidden="true">FABRICIO</p>
          <span className="hero__trazo" aria-hidden="true" />
          <div className="hero__foto-card">
            <img
              src={FotoPerfil}
              width="800"
              height="1000"
              alt="Fabricio Benítez"
              fetchPriority="high"
            />
          </div>

          <a
            className="hero__panel"
            href="https://www.pisandoofertas.com.ar"
            target="_blank"
            rel="noreferrer"
          >
            <span className="hero__panel-label">Online ahora</span>
            <p>
              <strong>Pisando Ofertas</strong>, mi comparador de zapatillas:
              reúne ofertas de 23 tiendas argentinas.
            </p>
          </a>
        </aside>
      </div>
    </section>
  );
}
