import "./Proyectos.css";

const CASOS = [
  {
    id: "pisando-ofertas",
    titulo: "Pisando Ofertas",
    estado: "Online",
    tipo: "Producto propio",
    resumen: "Comparador de zapatillas y botines en oferta de tiendas argentinas.",
    problema:
      "Para encontrar un buen precio hay que revisar tienda por tienda, y muchas veces no queda el talle.",
    solucion:
      "Un scraper recorre los catálogos, unifica los productos y alimenta un buscador con filtros por talle, marca y descuento.",
    desafio:
      "Cada tienda usa una plataforma distinta (VTEX, Salesforce, Magento). Armé conectores que llevan todo a un mismo modelo de datos, con reintentos cuando una tienda falla.",
    datos: [
      { valor: "+9.000", nombre: "ofertas" },
      { valor: "23", nombre: "tiendas" },
      { valor: "67", nombre: "marcas" },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Firebase", "GitHub Actions"],
    imagen: "/Proyectos/pisando-ofertas.webp",
    alt: "Portada de Pisando Ofertas con el buscador, los talles y la oferta del día",
    formato: "escritorio",
    demo: "https://www.pisandoofertas.com.ar",
    accion: "Ver sitio",
    destacado: true,
    repo: "https://github.com/FabriBenitez/descZapatillas",
    fondo: "#c9e9e8",
  },
  {
    id: "grizzly",
    titulo: "Grizzly",
    estado: "En desarrollo",
    tipo: "E-commerce",
    resumen: "Tienda de suplementos con panel de administración a medida.",
    problema:
      "Una tienda necesita vender, cobrar y controlar el stock sin saltar entre planillas y chats.",
    solucion:
      "Catálogo con filtros, checkout con Mercado Pago, seguimiento de pedidos y un panel para productos, stock, promociones, clientes y reportes.",
    desafio:
      "Que el pago y el pedido no se desincronicen: el estado se actualiza con webhooks de Mercado Pago procesados en el servidor.",
    stack: ["React", "TypeScript", "Supabase", "Mercado Pago", "Sass", "Vitest"],
    imagen: "/Proyectos/grizzly.webp",
    alt: "Catálogo de Grizzly con filtros por categoría, marca y precio",
    formato: "escritorio",
    repo: "https://github.com/FabriBenitez/Grizzly",
    fondo: "#f3d9d0",
  },
  {
    id: "lista-estudiante",
    titulo: "Lista Estudiante",
    estado: "Prototipo funcional",
    tipo: "Educación",
    resumen: "Asistencia escolar desde el celular, en unos 20 segundos por curso.",
    problema:
      "También soy docente: pasar lista en papel saca tiempo de clase y después cuesta consultarla.",
    solucion:
      "Todos arrancan como presentes y con un toque se marca al que falta. Queda un historial por curso que se puede corregir.",
    desafio:
      "Reducir los pasos al mínimo y evitar que se cargue dos veces la asistencia del mismo día.",
    stack: ["React", "Firebase", "React Router", "CSS"],
    imagen: "/Proyectos/lista-estudiante.webp",
    alt: "Pantalla de asistencia con alumnos de ejemplo marcados como presentes y ausentes",
    formato: "celular",
    demo: "https://lista-estudiante.vercel.app",
    accion: "Probar demo",
    fondo: "#d9e4fb",
  },
  {
    id: "21k",
    titulo: "21K",
    estado: "En desarrollo",
    tipo: "App mobile",
    resumen: "Running y fuerza en una sola app para llegar a la media maratón.",
    problema:
      "Las carreras quedan en una app y el gimnasio en otra, así que no se ve el progreso completo.",
    solucion:
      "Registro de entrenamientos, plan semanal, estadísticas y cuenta regresiva hasta el día de la carrera.",
    desafio:
      "Probar los recorridos completos sin tocar datos reales: armé un entorno local que levanta la base y usa la app como una persona.",
    stack: ["React Native", "Expo", "TypeScript", "Supabase"],
    imagen: "/Proyectos/21k.webp",
    alt: "Inicio de 21K con la fecha de la carrera, los kilómetros semanales y el ritmo promedio",
    formato: "celular",
    repo: "https://github.com/FabriBenitez/21K",
    fondo: "#e6f5a8",
  },
];

const OTROS = [
  {
    titulo: "E-commerce en .NET",
    texto:
      "Tienda full stack con ASP.NET Core, React y SQL Server: usuarios con JWT, ventas y cobros con Mercado Pago.",
    repo: "https://github.com/FabriBenitez/Ecommerce",
  },
  {
    titulo: "Pegala",
    texto:
      "App en desarrollo para emprendedores: encuentra videos de referencia en redes y los adapta a su producto con IA.",
  },
];

function Caso({ caso }) {
  const celular = caso.formato === "celular";
  const captura = (
    <img
      className="caso__captura"
      src={caso.imagen}
      alt={caso.alt}
      width={celular ? 560 : 1280}
      height={celular ? 1120 : 800}
      loading="lazy"
      decoding="async"
    />
  );

  return (
    <article
      id={caso.id}
      className={`caso caso--${caso.formato}${caso.destacado ? " caso--destacado" : ""}`}
      style={{ "--caso-fondo": caso.fondo }}>
      <div className="caso__visual">
        {caso.demo ? (
          <a
            className="caso__enlace-captura"
            href={caso.demo}
            target="_blank"
            rel="noreferrer"
            tabIndex={-1}
            aria-hidden="true"
          >
            {captura}
          </a>
        ) : (
          captura
        )}
      </div>

      <div className="caso__contenido">
        <p className="caso__meta">
          <span className="caso__estado">{caso.estado}</span>
          {caso.tipo}
        </p>
        <h3 className="caso__titulo">{caso.titulo}</h3>
        <p className="caso__resumen">{caso.resumen}</p>

        {caso.datos ? (
          <ul className="caso__datos">
            {caso.datos.map((dato) => (
              <li key={dato.nombre}>
                <strong>{dato.valor}</strong> {dato.nombre}
              </li>
            ))}
          </ul>
        ) : null}

        <p className="caso__problema">{caso.problema}</p>

        <p className="caso__stack">{caso.stack.join(" · ")}</p>

        {caso.demo || caso.repo ? (
          <div className="caso__acciones">
            {caso.demo ? (
              <a className="caso__link caso__link--primario" href={caso.demo} target="_blank" rel="noreferrer">
                {caso.accion}
              </a>
            ) : null}
            {caso.repo ? (
              <a
                className="caso__link"
                href={caso.repo}
                target="_blank"
                rel="noreferrer"
                aria-label={`Ver código de ${caso.titulo}`}
              >
                Ver código
              </a>
            ) : null}
          </div>
        ) : null}

        <details className="desplegable">
          <summary>Cómo lo resolví</summary>
          <p>{caso.solucion}</p>
          <p>
            <strong>Lo más difícil.</strong> {caso.desafio}
          </p>
        </details>
      </div>
    </article>
  );
}

export default function Proyectos() {
  return (
    <section id="proyectos" className="proyectos" aria-labelledby="proyectos-titulo">
      <div className="proyectos__contenedor">
        <header className="proyectos__encabezado">
          <h2 id="proyectos-titulo" className="titulo-seccion">Proyectos</h2>
        </header>

        {CASOS.map((caso) => (
          <Caso key={caso.titulo} caso={caso} />
        ))}

        <ul className="proyectos__otros" aria-label="Otros proyectos">
          {OTROS.map((otro) => (
            <li key={otro.titulo}>
              <h3>{otro.titulo}</h3>
              <p>{otro.texto}</p>
              {otro.repo ? (
                <a className="enlace" href={otro.repo} target="_blank" rel="noreferrer" aria-label={`Ver código de ${otro.titulo}`}>
                  Ver código
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
