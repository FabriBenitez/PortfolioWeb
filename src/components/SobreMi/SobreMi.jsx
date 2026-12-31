import "./SobreMi.css";

const CV = "/CV/CV Benitez Marcelo Fabricio.pdf";

const PRINCIPALES = [
  { nombre: "React", archivo: "React.svg" },
  { nombre: "Next.js", archivo: "nextjs.svg" },
  { nombre: "TypeScript", archivo: "typescript.svg" },
  { nombre: "React Native", archivo: "React-Native.svg" },
  { nombre: ".NET", archivo: "dotnet.svg" },
  { nombre: "SQL Server", archivo: "sql-server.svg" },
  { nombre: "Supabase", archivo: "supabase.svg" },
  { nombre: "Mercado Pago", archivo: "mercado-pago.svg" },
];

const OTRAS = [
  { grupo: "Frontend", nombres: "JavaScript, HTML, CSS, Sass" },
  { grupo: "Backend y datos", nombres: "C#, Python, Django, Firebase" },
  { grupo: "Herramientas", nombres: "Git, GitHub, Postman, Vercel, Trello, Miro" },
];

const ESTUDIOS = [
  { titulo: "Tecnicatura Universitaria en Programación", detalle: "UNAB · 2025 – en curso" },
  { titulo: "Tecnicatura Superior en Análisis de Sistemas", detalle: "ISFT 172 · 2022 – 2025" },
];

const CURSOS = [
  { titulo: "Inglés B1", detalle: "ISFT 172 · 2026", archivo: "certificado B1.jpg.jpeg" },
  { titulo: "React", detalle: "Coderhouse · 2025", archivo: "React.png" },
  { titulo: "JavaScript", detalle: "Coderhouse · 2025", archivo: "Javascript.png" },
  { titulo: "Desarrollo web", detalle: "Coderhouse · 2025", archivo: "Desarrollo Web.png" },
  { titulo: "C#", detalle: "Coderhouse · 2024", archivo: "csharp-coderhouse.png" },
  { titulo: "Desarrollo web con HTML", detalle: "Educación IT · 2023", archivo: "Desarrollo web con HTML.jpg" },
];

export default function SobreMi() {
  return (
    <section id="sobre-mi" className="sobre-mi" aria-labelledby="sobre-mi-titulo">
      <div className="sobre-mi__contenedor">
        <div className="sobre-mi__presentacion">
          <h2 id="sobre-mi-titulo" className="titulo-seccion">Sobre mí</h2>
          <p>
            Soy analista programador. Primero me ocupo de entender qué problema
            hay que resolver y después construyo una solución fácil de usar.
          </p>
          <p>
            También doy clases de programación en secundaria. Enseñar me
            acostumbró a explicar lo técnico en palabras simples.
          </p>
          <a className="enlace" href={CV} download>Descargar CV</a>
        </div>

        <div className="sobre-mi__datos">
          <div className="sobre-mi__bloque">
            <h3>Tecnologías que más uso</h3>
            <ul className="sobre-mi__tecnologias">
              {PRINCIPALES.map((tecnologia) => (
                <li key={tecnologia.nombre}>
                  <img src={`/Iconos/${tecnologia.archivo}`} alt="" width="20" height="20" loading="lazy" />
                  {tecnologia.nombre}
                </li>
              ))}
            </ul>
            <details className="desplegable">
              <summary>Ver las demás</summary>
              <dl className="sobre-mi__otras">
                {OTRAS.map((otra) => (
                  <div key={otra.grupo}>
                    <dt>{otra.grupo}</dt>
                    <dd>{otra.nombres}</dd>
                  </div>
                ))}
              </dl>
            </details>
          </div>

          <div className="sobre-mi__bloque">
            <h3>Formación</h3>
            <ul className="sobre-mi__estudios">
              {ESTUDIOS.map((estudio) => (
                <li key={estudio.titulo}>
                  <strong>{estudio.titulo}</strong>
                  <span>{estudio.detalle}</span>
                </li>
              ))}
            </ul>
            <details className="desplegable">
              <summary>Ver {CURSOS.length} certificados</summary>
              <ul className="sobre-mi__cursos">
                {CURSOS.map((curso) => (
                  <li key={curso.archivo}>
                    <a
                      className="enlace"
                      href={`/Certificados/${encodeURIComponent(curso.archivo)}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {curso.titulo}
                    </a>
                    <span>{curso.detalle}</span>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
