import { useState } from "react";
import "./Contacto.css";

const EMAIL = "fabribenitez6@gmail.com";
const MAILTO_LINK = `mailto:${EMAIL}`;
const LINKEDIN_URL = "https://www.linkedin.com/in/benitezmarcelofabricio/";
const WHATSAPP_URL = "https://wa.me/5491130869764";

// Cada motivo deja el mensaje armado: la persona solo completa los espacios.
const MOTIVOS = [
  {
    id: "web",
    nombre: "Una web o tienda",
    mensaje:
      "Hola Fabricio, vi tu portfolio y necesito una web o tienda online.\n\nMi negocio es: \nLo necesito para: ",
  },
  {
    id: "sistema",
    nombre: "Un sistema a medida",
    mensaje:
      "Hola Fabricio, vi tu portfolio y necesito ordenar un proceso con un sistema.\n\nHoy lo hacemos con: \nLo necesito para: ",
  },
  {
    id: "trabajo",
    nombre: "Una búsqueda laboral",
    mensaje:
      "Hola Fabricio, vi tu portfolio y te escribo por una búsqueda laboral.\n\nEmpresa: \nPuesto: ",
  },
];

export default function Contacto() {
  const [motivoId, setMotivoId] = useState(MOTIVOS[0].id);
  const { mensaje } = MOTIVOS.find((motivo) => motivo.id === motivoId);
  const texto = encodeURIComponent(mensaje);
  const asunto = encodeURIComponent("Consulta desde tu portfolio");

  return (
    <section id="contacto" className="contacto" aria-labelledby="contacto-titulo">
      <div className="contacto__contenedor">
        <div>
          <h2 id="contacto-titulo" className="contacto__titulo">Contame qué necesitás</h2>
          <p className="contacto__descripcion">
            Elegí una opción y te dejo el mensaje empezado. Completás dos datos y
            lo enviás.
          </p>
        </div>

        <div className="contacto__panel">
          <fieldset className="contacto__motivos">
            <legend>Busco</legend>
            {MOTIVOS.map((motivo) => (
              <label key={motivo.id} className="contacto__motivo">
                <input
                  type="radio"
                  name="motivo"
                  value={motivo.id}
                  checked={motivo.id === motivoId}
                  onChange={() => setMotivoId(motivo.id)}
                />
                <span>{motivo.nombre}</span>
              </label>
            ))}
          </fieldset>

          <p className="contacto__mensaje" aria-live="polite">{mensaje}</p>

          <a
            className="contacto__enviar"
            href={`${WHATSAPP_URL}?text=${texto}`}
            target="_blank"
            rel="noreferrer"
          >
            <img src="/Iconos/whatsapp.svg" alt="" width="20" height="20" />
            Seguir en WhatsApp
          </a>

          <p className="contacto__otros">
            También por{" "}
            <a href={`${MAILTO_LINK}?subject=${asunto}&body=${texto}`}>correo</a> o{" "}
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">LinkedIn</a>.
            <span className="contacto__direccion">{EMAIL}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
