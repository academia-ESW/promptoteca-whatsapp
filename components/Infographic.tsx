
import React, { forwardRef } from 'react';
import { WhatsAppIcon, StarIcon, KeyboardIcon, DesktopIcon, StructureIcon, StarterIcon, TeamIcon, CheckCircleIcon } from './icons';

// Helper function to highlight variables like {nombre}
const highlightVariables = (text: string) => {
  const parts = text.split(/({[^}]+})/g);
  return parts.map((part, index) =>
    part.startsWith('{') && part.endsWith('}') ? (
      <span key={index} className="font-mono bg-yellow-200 text-yellow-800 rounded px-1 py-0.5 whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    )
  );
};

// --- Sub-components defined outside the main component ---

interface SectionHeaderProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  iconContainerClassName?: string;
}
const SectionHeader: React.FC<SectionHeaderProps> = ({ icon, title, subtitle, iconContainerClassName = 'bg-teal-100 text-teal-600' }) => (
  <div className="flex items-start sm:items-center gap-4 mb-6">
    <div className={`${iconContainerClassName} p-3 rounded-full mt-1 sm:mt-0`}>{icon}</div>
    <div>
      <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
      <p className="text-gray-500 text-md">{subtitle}</p>
    </div>
  </div>
);

interface ListItemProps {
    title: string;
    children: React.ReactNode;
    borderColorClassName?: string;
}
const ListItem: React.FC<ListItemProps> = ({ title, children, borderColorClassName = 'border-blue-200' }) => (
    <li className={`mb-3 pl-2 border-l-4 ${borderColorClassName}`}>
        <p><strong className="font-semibold text-gray-700">{title}:</strong> {children}</p>
    </li>
);

interface PromptBubbleProps {
  command: string;
  text: string;
}
const PromptBubble: React.FC<PromptBubbleProps> = ({ command, text }) => (
  <div className="mb-4">
    <span className="inline-block bg-gray-200 text-gray-700 rounded-full px-3 py-1 text-sm font-semibold mr-2 mb-2 font-mono">{command}</span>
    <div className="bg-pink-100 p-4 rounded-2xl rounded-tl-none shadow-sm border border-pink-200">
      <p className="text-gray-800">{highlightVariables(text)}</p>
    </div>
  </div>
);

interface BestPracticeItemProps {
    title: string;
    children: React.ReactNode;
}
const BestPracticeItem: React.FC<BestPracticeItemProps> = ({ title, children }) => (
    <div className="flex items-start gap-3 mb-3">
        <div className="text-green-500 mt-1"><CheckCircleIcon /></div>
        <div>
            <h4 className="font-semibold text-gray-800">{title}</h4>
            <p className="text-gray-600 text-sm">{children}</p>
        </div>
    </div>
);

// --- Main Infographic Component ---

export const Infographic = forwardRef<HTMLDivElement>((props, ref) => {
  return (
    <div ref={ref} className="w-full max-w-4xl bg-white rounded-lg shadow-xl p-6 sm:p-10 text-gray-700 leading-relaxed">
      <header className="text-center border-b-2 border-gray-100 pb-6 mb-8">
        <h1 className="text-4xl font-extrabold text-teal-600">Cómo guardar prompts en una “promptoteca” de WhatsApp</h1>
        <p className="text-lg text-gray-600 mt-2">Una guía práctica para optimizar tu comunicación y ser más eficiente.</p>
      </header>

      {/* A) WhatsApp Business (Teal) */}
      <section className="mb-12">
        <SectionHeader 
          icon={<WhatsAppIcon />} 
          title="A) WhatsApp Business (Recomendado)" 
          subtitle="Usando “Respuestas rápidas” para máxima eficiencia."
          iconContainerClassName="bg-teal-100 text-teal-600"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
                <h3 className="font-bold text-xl mb-3 text-gray-800">Pasos para crear una respuesta rápida:</h3>
                <ol className="list-decimal list-inside space-y-3">
                    <li>Abrir WhatsApp Business → <strong>Configuración</strong> → <strong>Herramientas para la empresa</strong> → <strong>Respuestas rápidas</strong>.</li>
                    <li>Pulsar “<strong>+</strong>” para crear una nueva.</li>
                    <li><strong>Atajo:</strong> Define un comando corto que recuerdes, p. ej: <code className="bg-gray-200 p-1 rounded font-mono text-sm">/tasacion</code>, <code className="bg-gray-200 p-1 rounded font-mono text-sm">/captacion</code>.</li>
                    <li><strong>Mensaje:</strong> Pega tu plantilla con variables. <br/>
                        <div className="mt-2 p-3 bg-gray-100 rounded-lg text-sm border border-gray-200">
                        “Hola {highlightVariables('{nombre}')}, soy {highlightVariables('{agente}')} de {highlightVariables('{inmobiliaria}')}. Te escribo por {highlightVariables('{motivo}')}. ¿Podemos coordinar una visita el {highlightVariables('{dia}')} a las {highlightVariables('{hora}')}? Quedo atento.”
                        </div>
                    </li>
                    <li><strong>Adjuntos opcionales:</strong> Puedes agregar una foto, PDF o tu tarjeta.</li>
                    <li><strong>Uso:</strong> En cualquier chat escribe “/” y elige la respuesta. Edita las llaves antes de enviar.</li>
                </ol>
            </div>
            <div className="bg-teal-50 border border-teal-200 rounded-lg p-4">
                <h3 className="font-bold text-xl mb-3 text-teal-800">Buenas Prácticas</h3>
                <BestPracticeItem title="Biblioteca Mínima">Crea al menos 12 atajos organizados por etapa (Captación, Visitas, Seguimiento, etc.).</BestPracticeItem>
                <BestPracticeItem title="Convención de Nombres">Usa prefijos para filtrar rápido, ej: <code className="bg-teal-100 text-sm">cap_</code>, <code className="bg-teal-100 text-sm">vis_</code>, <code className="bg-teal-100 text-sm">seg_</code>.</BestPracticeItem>
                <BestPracticeItem title="Mantenimiento Mensual">Revisa y actualiza tu biblioteca para eliminar duplicados y mejorar el tono.</BestPracticeItem>
                <BestPracticeItem title="Respaldo Seguro">Guarda una copia maestra en Google Docs o Notion para reponerlas si cambias de teléfono.</BestPracticeItem>
            </div>
        </div>
      </section>

      {/* B) WhatsApp Personal (Indigo) */}
      <section className="mb-12">
        <SectionHeader 
          icon={<StarIcon />} 
          title="B) WhatsApp Personal"
          subtitle="Alternativas simples y efectivas sin Business."
          iconContainerClassName="bg-indigo-100 text-indigo-600"
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
                <h4 className="font-bold">Chat Contigo Mismo</h4>
                <p className="text-sm">Fija un chat contigo mismo y envía allí tus plantillas. Copia y pega cuando las necesites.</p>
            </div>
            <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
                <h4 className="font-bold">Mensajes Destacados</h4>
                <p className="text-sm">Mantén presionado un mensaje y pulsa la estrella (★) para guardarlo.</p>
            </div>
            <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
                <KeyboardIcon className="mx-auto mb-2 h-6 w-6"/>
                <h4 className="font-bold">Atajos del Teclado</h4>
                <p className="text-sm">Configura la sustitución de texto en tu iPhone o Android. Escribe <code className="bg-indigo-200 text-xs">tas1</code> y se expandirá.</p>
            </div>
            <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
                <DesktopIcon className="mx-auto mb-2 h-6 w-6"/>
                <h4 className="font-bold">Gestión de Escritorio</h4>
                <p className="text-sm">Usa las funciones de reemplazo de texto de Mac/Windows para consistencia.</p>
            </div>
        </div>
      </section>

      {/* C) Estructura del Prompt (Purple) */}
      <section className="mb-12">
        <SectionHeader 
          icon={<StructureIcon />} 
          title="C) Estructura de cada Prompt/Plantilla"
          subtitle="Los 4 pilares de un mensaje efectivo."
          iconContainerClassName="bg-purple-100 text-purple-600"
        />
        <ul className="space-y-4">
          <ListItem borderColorClassName="border-purple-200" title="Objetivo en una frase">Ej: “Coordinar visita”, “Reactivar contacto”.</ListItem>
          <ListItem borderColorClassName="border-purple-200" title="Texto base con variables">Usa {highlightVariables('{nombre}')}, {highlightVariables('{propiedad}')}, {highlightVariables('{barrio}')}, {highlightVariables('{precio}')}, etc.</ListItem>
          <ListItem borderColorClassName="border-purple-200" title="Cierre claro de acción">Ej: “¿Te va {highlightVariables('{día}')} {highlightVariables('{hora}')}? Si no, proponeme otro horario.”</ListItem>
          <ListItem borderColorClassName="border-purple-200" title="Versión corta y larga">Ten dos versiones del mismo prompt para adaptarte a diferentes contextos.</ListItem>
        </ul>
      </section>

      {/* D) Starter Kit (Pink) */}
      <section className="mb-12">
        <SectionHeader 
          icon={<StarterIcon />} 
          title="D) Mini “Starter Kit” de 6 Plantillas"
          subtitle="Copia, pega y adapta estas plantillas listas para usar."
          iconContainerClassName="bg-pink-100 text-pink-600"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
          <PromptBubble command="/presentacion" text="Hola {nombre}, soy {agente} de {inmobiliaria}. Ayudo a propietarios en {zona} a vender con procesos claros y sin sorpresas. ¿Tenés 5 minutos hoy o mañana para entender tu caso?" />
          <PromptBubble command="/tasacion" text="Para la tasación de {propiedad} en {barrio}, necesito: metros, antigüedad, estado, expensas y fotos recientes. Te envío un estimado en 24 h. ¿Me compartís esos datos?" />
          <PromptBubble command="/confirma_visita" text="Confirmo visita a {propiedad} el {dia} a las {hora}. Llevaré folleto y resumen de comparables. ¿Podés confirmar dirección y un teléfono alternativo?" />
          <PromptBubble command="/post_visita" text="Gracias por la visita de hoy a {propiedad}. ¿Qué te pareció lo mejor y qué te generó dudas? Con eso te envío opciones comparables en {zona}." />
          <PromptBubble command="/seguimiento_7d" text="Hola {nombre}, la semana pasada conversamos sobre {propiedad}. Tengo dos novedades en {zona} que encajan con tu búsqueda. ¿Te las envío ahora?" />
          <PromptBubble command="/hola_de_nuevo" text="Hola {nombre}, soy {agente}. Hace un tiempo hablamos sobre {interés}. Cambió la oferta en {zona}: bajaron valores y hay nuevas oportunidades. ¿Querés que te comparta un breve resumen?" />
        </div>
      </section>

      {/* E) Compartir con el Equipo (Orange) */}
      <section>
        <SectionHeader 
          icon={<TeamIcon />} 
          title="E) Compartir la Promptoteca con el Equipo"
          subtitle="Estandariza la comunicación y mejora los resultados grupales."
          iconContainerClassName="bg-orange-100 text-orange-600"
        />
        <ul className="list-disc list-inside space-y-2 text-gray-700">
            <li>Crear un <strong>documento maestro</strong> en Google Docs/Notion con categorías, variables y atajos.</li>
            <li>En WhatsApp Business, cada agente debe replicar las respuestas rápidas con los <strong>mismos atajos</strong>.</li>
            <li>Implementar un <strong>control de versiones</strong> simple, anotando la fecha y el responsable de la última edición.</li>
        </ul>
      </section>
    </div>
  );
});
