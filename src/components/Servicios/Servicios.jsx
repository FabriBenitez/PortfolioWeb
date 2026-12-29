import "./Servicios.css";

const SERVICIOS = [
  {
    titulo: "Tiendas online",
    texto: "Catálogo, pagos con Mercado Pago y un panel para manejar pedidos y stock.",
    ejemplo: { nombre: "Grizzly", ancla: "#grizzly" },
  },
  {
    titulo: "Sistemas a medida",
    texto: "Herramientas para dejar atrás el papel y las planillas en tareas de todos los días.",
    ejemplo: { nombre: "Lista Estudiante", ancla: "#lista-estudiante" },
  },
  {
    titulo: "Datos e integraciones",
    texto: "Conexión entre servicios y tareas que se repiten solas, sin cargar datos a mano.",
    ejemplo: { nombre: "Pisando Ofertas", ancla: "#pisando-ofertas" },
  },
];

const PASOS = [
  { titulo: "Entender", texto: "Vemos cómo trabajás hoy y qué te complica." },
  { titulo: "Ordenar", texto: "Definimos qué entra primero y en qué plazo." },
  { titulo: "Construir", texto: "Probás una versión que funciona y la ajustamos." },
];

export default function Servicios() {
  return (
    <section id="servicios" className="servicios" aria-labelledby="servicios-titulo">
      <div className="servicios__contenedor">
        <h2 id="servicios-titulo" className="titulo-seccion">Qué puedo hacer por vos</h2>

        <ul className="servicios__lista">
          {SERVICIOS.map((servicio) => (
            <li key={servicio.titulo}>
              <h3>{servicio.titulo}</h3>
              <p>{servicio.texto}</p>
              <a className="enlace" href={servicio.ejemplo.ancla}>
                Ver ejemplo: {servicio.ejemplo.nombre}
              </a>
            </li>
          ))}
        </ul>

        <div className="servicios__proceso">
          <h3 id="proceso-titulo">Cómo trabajamos</h3>
          <ol aria-labelledby="proceso-titulo">
            {PASOS.map((paso, indice) => (
              <li key={paso.titulo}>
                <span className="servicios__numero" aria-hidden="true">{indice + 1}</span>
                <div>
                  <h4>{paso.titulo}</h4>
                  <p>{paso.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
