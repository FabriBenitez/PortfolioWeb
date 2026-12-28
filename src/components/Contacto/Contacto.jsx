import "./Contacto.css";

const EMAIL = "fabribenitez6@gmail.com";
const MAILTO_LINK = `mailto:${EMAIL}?subject=Contacto%20desde%20tu%20portfolio`;
const LINKEDIN_URL = "https://www.linkedin.com/in/benitezmarcelofabricio/";
const WHATSAPP_URL = `https://wa.me/5491130869764?text=${encodeURIComponent(
  "Hola Fabricio, vi tu portfolio y quería hacerte una consulta.",
)}`;

const CANALES = [
  { nombre: "WhatsApp", valor: "11 3086-9764", href: WHATSAPP_URL },
  { nombre: "Correo", valor: EMAIL, href: MAILTO_LINK },
  { nombre: "LinkedIn", valor: "benitezmarcelofabricio", href: LINKEDIN_URL },
];

export default function Contacto() {
  return (
    <section id="contacto" className="contacto" aria-labelledby="contacto-titulo">
      <div className="contacto__contenedor">
        <div>
          <h2 id="contacto-titulo" className="contacto__titulo">Contame qué necesitás</h2>
          <p className="contacto__descripcion">
            Un proyecto, una búsqueda laboral o una idea que todavía no está
            clara. Con unas líneas sobre el problema y los tiempos ya podemos
            empezar.
          </p>
        </div>

        <ul className="contacto__canales">
          {CANALES.map((canal) => {
            const externo = canal.href.startsWith("http");

            return (
              <li key={canal.nombre}>
                <a
                  href={canal.href}
                  target={externo ? "_blank" : undefined}
                  rel={externo ? "noreferrer" : undefined}
                >
                  <span className="contacto__nombre">{canal.nombre}</span>
                  <span className="contacto__valor">{canal.valor}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
