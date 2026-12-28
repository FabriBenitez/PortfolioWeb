import "./Certificados.css";

const ESTUDIOS = [
  {
    titulo: "Tecnicatura Universitaria en Programación",
    lugar: "UNAB",
    periodo: "2025 – en curso",
  },
  {
    titulo: "Tecnicatura Superior en Análisis de Sistemas",
    lugar: "ISFT 172",
    periodo: "2022 – 2025",
  },
];

const CURSOS = [
  { titulo: "Inglés B1", lugar: "ISFT 172", anio: "2026", archivo: "certificado B1.jpg.jpeg" },
  { titulo: "React", lugar: "Coderhouse", anio: "2025", archivo: "React.png" },
  { titulo: "JavaScript", lugar: "Coderhouse", anio: "2025", archivo: "Javascript.png" },
  { titulo: "Desarrollo web", lugar: "Coderhouse", anio: "2025", archivo: "Desarrollo Web.png" },
  { titulo: "C#", lugar: "Coderhouse", anio: "2024", archivo: "csharp-coderhouse.png" },
  { titulo: "Desarrollo web con HTML", lugar: "Educación IT", anio: "2023", archivo: "Desarrollo web con HTML.jpg" },
];

export default function Certificados() {
  return (
    <section id="certificados" className="formacion" aria-labelledby="certificados-titulo">
      <div className="formacion__contenedor">
        <h2 id="certificados-titulo" className="formacion__titulo">Formación</h2>

        <div className="formacion__columnas">
          <ul className="formacion__estudios" aria-label="Estudios">
            {ESTUDIOS.map((estudio) => (
              <li key={estudio.titulo}>
                <h3>{estudio.titulo}</h3>
                <p>{estudio.lugar} · {estudio.periodo}</p>
              </li>
            ))}
          </ul>

          <ul className="formacion__cursos" aria-label="Cursos y certificados">
            {CURSOS.map((curso) => (
              <li key={curso.archivo}>
                <a href={`/Certificados/${encodeURIComponent(curso.archivo)}`} target="_blank" rel="noreferrer">
                  <span className="formacion__curso">{curso.titulo}</span>
                  <span className="formacion__lugar">{curso.lugar} · {curso.anio}</span>
                  <span className="formacion__ver">Ver certificado</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
