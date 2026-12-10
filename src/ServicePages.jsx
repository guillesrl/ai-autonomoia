import React from 'react';
import { AudienceNotice } from './AudienceNotice.jsx';
import { Logo } from './components/Footer.jsx';

const services = {
  "pelu": [
    "reservas-whatsapp-peluquerias",
    "Peluquerías y estética",
    "Reservas por WhatsApp para peluquerías y centros de estética",
    "Confirma citas por WhatsApp, consulta la agenda del salón y envía recordatorios sin tener que dejar a medias un servicio.",
    [
      [
        "Entiende qué quiere reservar",
        "Pregunta si el cliente quiere un corte, color o manicura y aplica la duración que has definido para ese servicio."
      ],
      [
        "Comprueba los huecos de la agenda",
        "Consulta la agenda del salón y la duración del servicio. Si no hay hueco a la hora pedida, ofrece los más cercanos y vuelve a comprobar antes de confirmar."
      ],
      [
        "Confirma la cita y envía un recordatorio",
        "El cliente recibe la fecha y la hora por WhatsApp. Si la integración lo permite, también puede recibir un recordatorio antes de la cita."
      ]
    ],
    [
      "Hola, ¿hay hueco para corte y peinado el viernes a las 17:00?",
      "He mirado la agenda: a las 17:00 no hay hueco para corte y peinado. Puedo ofrecerte las 18:30 del viernes o las 10:00 del sábado.",
      "El viernes a las 18:30. Soy Lucía.",
      "Acabo de comprobar que sigue libre. Lucía, tu cita de corte y peinado queda confirmada para el viernes a las 18:30."
    ],
    "Revisamos qué servicios se pueden reservar, con qué agenda trabajas y qué consultas prefieres atender tú. Probamos el recorrido antes de activarlo."
  ],
  "inmo": [
    "asistente-whatsapp-inmobiliarias",
    "Inmobiliarias",
    "Asistente de WhatsApp para inmobiliarias",
    "Responde consultas sobre inmuebles, recoge los datos del interesado y coordina visitas desde WhatsApp, aunque tu equipo esté ocupado.",
    [
      [
        "Identifica el anuncio",
        "Pide la referencia o el enlace y responde a partir de la ficha: precio, zona o habitaciones. Si falta un dato, deriva la consulta a tu equipo."
      ],
      [
        "Recoge lo necesario para el seguimiento",
        "Pregunta si busca comprar o alquilar y, cuando corresponde, en qué zona y con qué presupuesto. El agente recibe un resumen de la consulta."
      ],
      [
        "Coordina una visita",
        "Comprueba la agenda de visitas si está conectada y propone otro horario si el solicitado no está libre. Si la visita requiere aprobación, pasa la solicitud al equipo sin darla por confirmada."
      ]
    ],
    [
      "¿Sigue disponible el piso A-204? ¿Puedo verlo el jueves a las 17:00?",
      "La ficha indica que sigue disponible. He mirado la agenda de visitas: el jueves a las 17:00 no hay hueco, pero puedo proponerte el viernes a las 17:30.",
      "El viernes a las 17:30 me viene bien.",
      "Paso tu solicitud al equipo. La visita queda pendiente hasta que te la confirmen."
    ],
    "Revisamos de dónde salen las fichas, cómo repartes las consultas y quién confirma las visitas. Las integraciones con catálogo, agenda o CRM dependen de las herramientas que uses."
  ]
};

export function IndustryLinks() {
  return (
    <section className="sector-wrap sector-block" aria-labelledby="sectores">
      <h2 id="sectores">Soluciones por sector</h2>
      <div className="sector-grid">
        {Object.entries(services).map(([id, [path, label, title, intro]]) => (
          <a className="sector-card" key={id} href={'/' + path} data-audience-click={`sector-${id}`}>
            <span className="sector-kicker">{label}</span>
            <strong>{title} <span aria-hidden="true">→</span></strong>
            <p>{intro}</p>
          </a>
        ))}
      </div>
    </section>
  );
}

function ServicePage({ id }) {
  const [, label, title, intro, steps, messages, setup] = services[id];
  const [otherPath, , otherTitle] = services[id === 'pelu' ? 'inmo' : 'pelu'];
  return (
    <>
      <header className="sector-header">
        <div className="sector-wrap">
          <a href="/" aria-label="Inicio de Autonomo IA"><Logo inverted /></a>
          <a className="sector-button" href="/#contacto" data-audience-click={`${id}-auditoria`}>Auditoría gratis</a>
        </div>
      </header>
      <main>
        <section className="sector-hero" data-audience-section={`${id}-inicio`}>
          <div className="sector-wrap">
            <p className="sector-kicker">{label}</p>
            <h1>{title}</h1>
            <p>{intro}</p>
            <a href="#ejemplo" className="sector-button sector-outline" data-audience-click={`${id}-ejemplo`}>Ver un ejemplo</a>
          </div>
        </section>
        <section className="sector-wrap sector-block" data-audience-section={`${id}-flujo`}>
          <h2>Cómo funciona</h2>
          <ol className="sector-grid sector-steps">
            {steps.map(([heading, text], i) => (
              <li key={heading} className="sector-card">
                <span className="sector-kicker" aria-hidden="true">0{i + 1}</span>
                <h3>{heading}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </section>
        <section id="ejemplo" className="sector-wrap sector-block sector-grid sector-example" data-audience-section={`${id}-ejemplo`}>
          <div>
            <p className="sector-kicker">Conversación de ejemplo</p>
            <h2>Así se vería en WhatsApp</h2>
            <p>{id === 'pelu'
              ? 'Ejemplo con la agenda del salón conectada: el asistente ofrece otro hueco y vuelve a comprobarlo antes de reservar.'
              : 'Ejemplo con la ficha del inmueble y la agenda conectadas: el asistente propone otro horario y el equipo confirma la visita.'}</p>
            {id === 'inmo' && <p className="sector-demo"><a href="https://inmo.guillers.es/" data-audience-click="inmo-demo">Ver demo inmobiliaria →</a></p>}
            {id === 'pelu' && <p className="sector-demo"><a href="https://guillesrl.github.io/peluqueria-premium/" data-audience-click="pelu-demo">Probar la demo de reserva →</a><br />Muestra el recorrido con horarios de ejemplo. No envía mensajes ni crea citas.</p>}
          </div>
          <ol className="sector-chat" aria-label="Ejemplo de mensajes">
            {messages.map((message, i) => (
              <li key={message} className={i % 2 ? 'sector-chat-reply' : undefined}>
                <strong>{i % 2 ? 'Asistente' : id === 'pelu' ? 'Cliente' : 'Interesado'}</strong>
                <p>{message}</p>
              </li>
            ))}
          </ol>
        </section>
        <section className="sector-wrap sector-block" data-audience-section={`${id}-contacto`}>
          <div className="sector-card sector-contact">
            <h2>Veamos si encaja con tu negocio</h2>
            <p>{setup}</p>
            <a className="sector-button" href="/#contacto" data-audience-click={`${id}-auditoria`}>Solicitar una auditoría gratis</a>
          </div>
        </section>
      </main>
      <footer className="sector-wrap sector-footer">
        <a href="/">Volver a la portada</a>
        <a href={'/' + otherPath}>{otherTitle}</a>
        <a href="/privacidad">Privacidad</a>
        <a href="/aviso-legal">Aviso legal</a>
      </footer>
      <AudienceNotice page={id} />
    </>
  );
}

export const PeluPage = () => <ServicePage id="pelu" />;
export const InmoPage = () => <ServicePage id="inmo" />;
