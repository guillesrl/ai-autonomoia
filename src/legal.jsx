import React from 'react';import { createRoot, hydrateRoot } from 'react-dom/client';
import { Logo } from './components/Footer.jsx';
import './styles.css';

const pageStyle = {
  maxWidth: 800,
  margin: '0 auto',
  padding: '48px var(--container-pad) 80px',
};

function Header() {
  return (
    <header style={{ borderBottom: '1px solid var(--border-default)', padding: '18px var(--container-pad)' }}>
      <a href="/" aria-label="Volver a la página de inicio" style={{ textDecoration: 'none' }}><Logo /></a>
    </header>
  );
}

function Layout({ title, updated, children }) {
  return (
    <>
      <Header />
      <main style={pageStyle} className="legal-page">
        <a href="/" style={{ color: 'var(--fg-accent)', fontSize: 14, textDecoration: 'none', fontWeight: 600 }}>← Volver al inicio</a>
        <h1 style={{ fontSize: 'clamp(32px, 5vw, 48px)', color: 'var(--fg-primary)', letterSpacing: '-0.03em', lineHeight: 1.1, margin: '24px 0 12px' }}>{title}</h1>
        <p style={{ color: 'var(--fg-tertiary)', marginBottom: 40 }}>Última actualización: {updated}</p>
        {children}
      </main>
      <footer style={{ borderTop: '1px solid var(--border-default)', padding: '28px var(--container-pad)', textAlign: 'center', color: 'var(--fg-tertiary)', fontSize: 13 }}>
        © 2026 Autonomo IA · <a href="/privacidad">Privacidad</a> · <a href="/aviso-legal">Aviso legal</a>
      </footer>
    </>
  );
}

const Section = ({ title, children }) => <section style={{ padding: 0, marginBottom: 30 }}><h2>{title}</h2>{children}</section>;

export function PrivacyPage() {
  return <Layout title="Política de privacidad" updated="9 de diciembre de 2026">
    <p>En Autonomo IA tratamos los datos personales con responsabilidad y únicamente para atender tu solicitud, preparar una auditoría o propuesta y prestar nuestros servicios de automatización. Esta política se aplica al sitio <a href="https://guillers.es">guillers.es</a> y se interpreta conforme a la <strong>Llei 29/2021, del 28 d’octubre, qualificada de protecció de dades personals</strong> del Principado de Andorra.</p>
    <Section title="1. Responsable del tratamiento">
      <p><strong>Responsable identificado como:</strong> Guillesrl<br /><strong>Nombre del servicio:</strong> Autonomo IA<br /><strong>Contacto:</strong> <a href="mailto:guillesrl@gmail.com">guillesrl@gmail.com</a><br /><strong>Teléfono:</strong> <a href="tel:+376615808">+376 615 808</a><br /><strong>Dirección postal:</strong> Les Canals 4, AD500 Andorra la Vella, Andorra</p>
      <p>Guillesrl es el nombre utilizado en Meta Developers. Autonomo IA es la denominación del servicio y no se presenta como una sociedad constituida. Esta identificación no equivale a una razón social ni al nombre civil completo de la persona responsable.</p>
    </Section>
    <Section title="2. Datos que recogemos">
      <p>En el formulario de contacto podemos tratar tu nombre, correo electrónico, teléfono, sector profesional, aceptación de esta política y la información que nos envíes. El formulario añade datos técnicos de la solicitud, como la fecha y hora, el origen del formulario y los identificadores necesarios para gestionar el envío.</p>
      <p>El sitio puede recibir o registrar, cuando sea técnicamente necesario para su funcionamiento y seguridad, la dirección IP, navegador, sistema operativo, dispositivo, idioma, página de procedencia y registros de errores o accesos. No utilizamos Google Analytics ni cargamos Google Fonts desde esta web.</p>
    </Section>
    <Section title="3. WhatsApp, inteligencia artificial y automatizaciones">
      <p>El sitio incluye un enlace para contactar por WhatsApp. Al utilizarlo, la comunicación se realiza directamente mediante WhatsApp y queda sujeta a la política de privacidad de Meta/WhatsApp y a la configuración de tu dispositivo. No tenemos acceso a los datos de tu cuenta de WhatsApp que no nos comuniques voluntariamente.</p>
      <p>El formulario de esta web envía los datos facilitados al webhook de n8n utilizado para recibir y gestionar solicitudes. Actualmente la web no incorpora un chatbot de IA propio ni ejecuta conversaciones de IA dentro de la página. Si solicitas nuestros servicios, podremos tratar mensajes, números de teléfono, datos de agenda, consultas y otra información necesaria para configurar, mantener o dar soporte a automatizaciones, asistentes de IA, WhatsApp, CRM, calendarios y otras herramientas que se acuerden contigo.</p>
      <p>Cuando una automatización utilice un proveedor de IA o una herramienta externa, el tratamiento se realizará únicamente en la medida necesaria para prestar el servicio y conforme a la configuración y condiciones del proyecto correspondiente.</p>
    </Section>
    <Section title="4. Finalidades y bases jurídicas">
      <ul>
        <li><strong>Solicitudes de auditoría, presupuesto o contratación:</strong> medidas precontractuales solicitadas por ti, para responder y preparar la propuesta.</li>
        <li><strong>Prestación del servicio y soporte contratado:</strong> ejecución del contrato, para gestionar las comunicaciones y actuaciones necesarias.</li>
        <li><strong>Consultas generales:</strong> interés legítimo en responder a las comunicaciones recibidas, limitado a atender la consulta y sujeto a la ponderación de tus derechos.</li>
        <li><strong>Seguridad del sitio y de los sistemas:</strong> interés legítimo en prevenir accesos indebidos y gestionar incidencias, mediante tratamientos necesarios y proporcionados.</li>
        <li><strong>Facturación y obligaciones administrativas:</strong> cumplimiento de las obligaciones legales aplicables cuando exista una relación que las genere.</li>
      </ul>
      <p>La casilla del formulario acredita la lectura de esta información; no autoriza publicidad ni constituye un consentimiento genérico para cualquier tratamiento. Si un tratamiento adicional requiere tu consentimiento, deberá solicitarse de forma específica y podrás retirarlo. Los campos obligatorios se utilizan para gestionar la solicitud; sin ellos no podrás enviarla mediante el formulario.</p>
    </Section>
    <Section title="5. Proveedores y destinatarios">
      <p>No vendemos ni alquilamos tus datos. Podemos comunicarlos a proveedores que actúan por nuestra cuenta y solo en la medida necesaria para prestar el servicio: alojamiento y despliegue de la web, recepción y automatización de formularios mediante n8n, correo electrónico, comunicación mediante WhatsApp/Meta y herramientas de IA, agenda, CRM o soporte que se contraten o configuren para un proyecto.</p>
      <p>Estos proveedores deben aplicar las garantías y contratos exigibles. En la actualidad, el formulario de la web utiliza un webhook de n8n autoalojado en <a href="https://n8n.guillers.es">n8n.guillers.es</a>. La web no utiliza Google Analytics ni Google Fonts. Los enlaces externos, como WhatsApp, quedan sujetos a sus propios responsables y políticas.</p>
    </Section>
    <Section title="6. Transferencias internacionales">
      <p>Las comunicaciones mediante correo y el uso de WhatsApp pueden implicar transferencias internacionales. El país del servidor de n8n, los destinos efectivos de cada proveedor y los mecanismos concretos de transferencia deben comprobarse y documentarse antes de cada tratamiento.</p>
      <p>Las transferencias deben ajustarse a los artículos 42 a 45 de la Llei 29/2021. No se afirma que exista una decisión de adecuación o un contrato específico para un proveedor sin comprobar su aplicación. Puedes solicitar información sobre destinatarios, países y garantías, y una copia cuando corresponda, escribiendo a <a href="mailto:guillesrl@gmail.com">guillesrl@gmail.com</a>.</p>
      <p>El enlace de WhatsApp y las herramientas externas solo se activan o utilizan según la interacción del usuario o la configuración del servicio contratado. No transferimos datos a proveedores de IA desde esta página salvo que sean necesarios para un servicio solicitado y configurado.</p>
    </Section>
    <Section title="7. Conservación de los datos">
      <p>Los datos enviados mediante el formulario se conservarán durante un máximo de 24 meses desde la última comunicación relacionada con la solicitud, salvo que exista una relación contractual, una obligación legal o una reclamación que justifique conservarlos durante más tiempo.</p>
      <p>Los datos necesarios para la relación contractual, facturación o defensa de derechos se conservarán durante los plazos legales aplicables. Los registros técnicos y de seguridad se conservarán durante un máximo de 12 meses, salvo que sea necesario conservarlos para investigar un incidente. Las comunicaciones de soporte y de herramientas de automatización se eliminarán o anonimizarán cuando dejen de ser necesarias y, como criterio general, en un plazo máximo de 12 meses desde la última interacción.</p>
    </Section>
    <div id="audiencia">
    <Section title="8. Cookies y estadísticas de audiencia">
      <p>La web no utiliza Google Analytics, Google Fonts ni cookies publicitarias propias. Los enlaces a terceros, como WhatsApp, pueden establecer sus propias cookies cuando abandonas esta web y quedan sujetos a sus políticas.</p>
      <p>Cuando están habilitadas, las estadísticas propias de la portada y las páginas de soluciones cuentan cargas visibles, secciones mostradas y clics en controles seleccionados. No usan cookies ni identificadores de visitante, no guardan direcciones IP en las estadísticas ni recogen el contenido del formulario. Solo se conservan totales diarios hasta 90 días en el alojamiento de la web, sin enviarlos a servicios de analítica externos. Se respetan las señales No rastrear y Control Global de Privacidad del navegador.</p>
      <p>Si elegís «Contar este navegador este mes», guardamos el mes en curso en el almacenamiento de este navegador para no contarlo dos veces. No se envían identificadores al servidor: solo se suma uno a un total. La elección no se renueva automáticamente el mes siguiente. Podés borrar la marca en los ajustes de datos del sitio de tu navegador.</p>
      <p>También contamos por separado las solicitudes a páginas que se declaran como agentes de OpenAI y las visitas con una señal de procedencia de un asistente. Para las visitas, el navegador solo envía una categoría como «ChatGPT», nunca la URL de origen ni sus parámetros. No se guardan en estas estadísticas la identificación del navegador, la dirección IP ni el texto de cabeceras; solo totales diarios.</p>
    </Section>
    </div>
    <Section title="9. Tus derechos">
      <p>Puedes solicitar acceso, rectificación, supresión, oposición, limitación del tratamiento o portabilidad escribiendo a <a href="mailto:guillesrl@gmail.com">guillesrl@gmail.com</a>. También puedes retirar el consentimiento cuando el tratamiento se base en él. Podremos pedir información adicional únicamente cuando sea necesario para verificar tu identidad.</p>
      <p>Si consideras que el tratamiento no se ajusta a la normativa, puedes presentar una reclamación ante la <a href="https://www.apda.ad/" target="_blank" rel="noreferrer">Agència Andorrana de Protecció de Dades (APDA)</a>.</p>
    </Section>
    <Section title="10. Seguridad y cambios">
      <p>Aplicamos medidas técnicas y organizativas razonables, incluido el uso de HTTPS, controles de acceso y medidas de protección del alojamiento y de los sistemas que intervienen en la gestión de solicitudes. Ningún sistema conectado a internet puede garantizar una seguridad absoluta.</p>
      <p>Esta política puede actualizarse para reflejar cambios legales, técnicos, de proveedores o de servicio. La fecha de actualización indicará la versión vigente.</p>
    </Section>
    <Section title="11. Ámbito de aplicación">
      <p>La referencia normativa principal es la Llei 29/2021 de Andorra. El Reglamento (UE) 2016/679 (RGPD) será también aplicable cuando concurran los supuestos de su artículo 3, incluidos la oferta de bienes o servicios a personas que se encuentren en la Unión Europea o el control de su comportamiento en ella. La terminación .es del dominio no determina por sí sola la aplicación del RGPD.</p>
      <p>Puedes consultar la <a href="https://www.portaljuridicandorra.ad/L2021029" target="_blank" rel="noreferrer">Llei 29/2021</a> y la información de la <a href="https://www.apda.ad/drets-i-obligacions" target="_blank" rel="noreferrer">APDA sobre derechos y obligaciones</a>.</p>
    </Section>
  </Layout>;
}

export function LegalNoticePage() {
  return <Layout title="Aviso legal" updated="7 de octubre de 2026">
    <Section title="1. Titular del sitio">
      <p>Este sitio web, accesible en <a href="https://guillers.es">guillers.es</a>, es gestionado bajo el nombre Guillesrl, utilizado en Meta Developers, y ofrece el servicio Autonomo IA. Dirección postal: Les Canals 4, AD500 Andorra la Vella, Andorra. Para cualquier consulta puedes contactar en <a href="mailto:guillesrl@gmail.com">guillesrl@gmail.com</a> o en el teléfono <a href="tel:+376615808">+376 615 808</a>. Actividad: diseño, despliegue y soporte de automatizaciones de inteligencia artificial para empresas. Guillesrl no se presenta como una razón social ni como la identificación civil completa del titular.</p>
    </Section>
    <Section title="2. Objeto y uso del sitio">
      <p>El sitio ofrece información sobre los servicios de Autonomo IA y permite solicitar una auditoría o contacto comercial. Quien lo utiliza se compromete a hacerlo de forma lícita, diligente y respetuosa, sin perjudicar la seguridad, disponibilidad o derechos de terceros.</p>
    </Section>
    <Section title="3. Propiedad intelectual">
      <p>Los contenidos, textos, diseños, marcas, logotipos y demás elementos del sitio están protegidos por la normativa aplicable. No se permite su reproducción, distribución, transformación o comunicación pública sin autorización previa y por escrito del titular, salvo los usos legalmente permitidos.</p>
    </Section>
    <Section title="4. Enlaces y responsabilidad">
      <p>Este sitio puede incluir enlaces a páginas de terceros. Autonomo IA no controla ni asume responsabilidad sobre sus contenidos, disponibilidad o políticas. La información publicada tiene carácter informativo y no constituye una oferta vinculante; las condiciones de cada servicio se concretarán en la propuesta o contrato correspondiente.</p>
    </Section>
    <Section title="5. Protección de datos">
      <p>El tratamiento de datos personales se rige por la <a href="/privacidad">Política de privacidad</a>. Al utilizar el formulario, declaras que los datos facilitados son veraces y que cuentas con legitimación para proporcionarlos.</p>
    </Section>
    <Section title="6. Legislación aplicable">
      <p>Este aviso se interpreta conforme a la normativa aplicable al titular y al servicio prestado, sin perjuicio de los derechos imperativos que correspondan a las personas consumidoras y usuarias.</p>
    </Section>
  </Layout>;
}

export function mountLegalPage(Page) {
  const root = document.getElementById('root');
  if (root.hasChildNodes()) hydrateRoot(root, <Page />);
  else createRoot(root).render(<Page />);
}
