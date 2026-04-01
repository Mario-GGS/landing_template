import type { LandingConfig } from "../../types/landing";

export const fluxOpsConfig: LandingConfig = {
  site: {
    language: "es",
    businessName: "FluxOps",
    legalName: "FluxOps Studio",
    tagline: "Automatización operativa, integraciones y flujos conectados para equipos que necesitan menos fricción.",
    metaTitle: "FluxOps | Automatización de procesos, integraciones y operaciones conectadas",
    metaDescription:
      "Diseñamos e implementamos automatizaciones con n8n, integraciones internas, formularios inteligentes, dashboards operativos y landing pages conectadas a seguimiento real."
  },
  brand: {
    logoText: "FluxOps",
    activeVariant: "teal",
    logoVariants: {
      teal: {
        name: "Teal",
        markBg: "#071d20",
        markStroke: "#9ae7e8",
        markDot: "#69d6df",
        wordmark: "#dffafa"
      },
      ice: {
        name: "Ice",
        markBg: "#dff8fb",
        markStroke: "#0f6b74",
        markDot: "#18b8c7",
        wordmark: "#062a2e"
      }
    }
  },
  theme: {
    colors: {
      bg: "#f4fbfb",
      surface: "#fbfefe",
      surfaceStrong: "#edf7f8",
      text: "#0c1820",
      textMuted: "#556771",
      brand: "#0d4f58",
      brandStrong: "#093740",
      accent: "#1db6c4",
      accentSoft: "#9fe8ef",
      border: "#d4e5e8",
      grid: "rgba(8, 60, 66, 0.08)",
      glow: "rgba(66, 198, 213, 0.22)"
    },
    fonts: {
      heading: "'Syne', sans-serif",
      body: "'Manrope', sans-serif"
    }
  },
  navigation: {
    items: [
      { label: "Servicios", href: "#servicios" },
      { label: "Proceso", href: "#proceso" },
      { label: "Casos", href: "#casos" },
      { label: "FAQ", href: "#faq" },
      { label: "Contacto", href: "#contacto" }
    ],
    primaryCta: {
      label: "Agendar llamada",
      href: "#contacto"
    }
  },
  hero: {
    eyebrow: "Automatización operativa para equipos que ya no quieren depender de tareas manuales",
    headline: "Automatizamos procesos para que tu operación deje de depender de tareas manuales.",
    subheadline:
      "Implementamos flujos con n8n, integraciones entre herramientas, landing pages conectadas a automatización, CRM intake y seguimiento automático para equipos pequeños y medianos.",
    primaryCta: {
      label: "Agendar llamada",
      href: "#contacto"
    },
    secondaryCta: {
      label: "Ver servicios",
      href: "#servicios",
      variant: "secondary"
    },
    highlights: [
      "n8n e integraciones internas",
      "Captura, clasificación y follow-up automáticos",
      "Dashboards y visibilidad operativa"
    ],
    stats: [
      { value: "< 4 semanas", label: "para poner un flujo prioritario en producción" },
      { value: "1 fuente", label: "de verdad operativa en vez de datos dispersos" },
      { value: "0 cuellos", label: "dependientes de una sola persona" }
    ]
  },
  trust: {
    items: [
      "Menos trabajo manual",
      "Procesos conectados",
      "Captura y seguimiento automáticos",
      "Implementación rápida"
    ]
  },
  services: {
    eyebrow: "Servicios",
    title: "Sistemas operativos livianos para vender, coordinar y dar seguimiento sin fricción.",
    description:
      "No vendemos automatización como adorno. Diseñamos flujos concretos que quitan tareas repetitivas, conectan herramientas y dejan trazabilidad real para operar mejor.",
    items: [
      {
        index: "01",
        title: "Automatización con n8n",
        description:
          "Diseño y despliegue de flujos que eliminan pasos manuales, enrutan información y ejecutan acciones en el momento correcto.",
        bullets: ["Webhooks, lógica y orquestación", "Procesos internos y comerciales"]
      },
      {
        index: "02",
        title: "Integraciones entre herramientas",
        description:
          "Conectamos CRM, formularios, email, hojas de cálculo, mensajería y sistemas internos para que la información deje de vivir fragmentada.",
        bullets: ["Sincronización de datos", "Eventos y acciones entre plataformas"]
      },
      {
        index: "03",
        title: "Landing pages orientadas a conversión",
        description:
          "Creamos páginas que no sólo capturan leads: también activan automatizaciones, clasifican intención y disparan seguimiento.",
        bullets: ["Mensajería clara y B2B", "Conexión a pipelines y automatizaciones"]
      },
      {
        index: "04",
        title: "Formularios y pipelines automáticos",
        description:
          "Captura inteligente, validación de datos, asignación, enriquecimiento y creación automática de registros o tareas.",
        bullets: ["Intake comercial y operativo", "Rutas por prioridad o segmento"]
      },
      {
        index: "05",
        title: "Dashboards y visibilidad operativa",
        description:
          "Convertimos actividad dispersa en vistas claras para saber qué entró, qué se atendió, dónde se atoró y qué requiere acción.",
        bullets: ["Métricas útiles", "Seguimiento sin perseguir datos"]
      },
      {
        index: "06",
        title: "Optimización de procesos internos",
        description:
          "Mapeamos cómo opera tu equipo hoy y rediseñamos el flujo para reducir dependencia humana, retrabajo y tiempos muertos.",
        bullets: ["Diagnóstico de fricción", "Mejora iterativa del sistema"]
      }
    ]
  },
  process: {
    eyebrow: "Cómo trabajamos",
    title: "Entramos al proceso, no sólo a la herramienta.",
    description:
      "La implementación funciona porque primero entendemos dónde se pierde tiempo, qué decisiones necesitan contexto y qué parte del flujo conviene automatizar ahora.",
    steps: [
      {
        title: "Descubrimiento del proceso",
        description:
          "Documentamos entradas, responsables, excepciones y puntos de fricción para ver cómo opera realmente el equipo.",
        detail: "Qué pasa hoy, dónde se rompe y cuánto cuesta mantenerlo manual."
      },
      {
        title: "Diseño del flujo",
        description:
          "Definimos el recorrido ideal de la información, reglas, validaciones y handoffs entre herramientas o personas.",
        detail: "Arquitectura simple, trazable y con margen para crecer."
      },
      {
        title: "Implementación e integración",
        description:
          "Construimos los flujos, conectamos herramientas, probamos escenarios y dejamos el sistema listo para operar.",
        detail: "n8n, formularios, CRM, alerts, dashboards y lógica de negocio."
      },
      {
        title: "Iteración y mejora",
        description:
          "Medimos uso, detectamos cuellos nuevos y ajustamos el sistema para que siga siendo útil cuando cambie la operación.",
        detail: "Automatización viva, no entrega estática."
      }
    ]
  },
  problems: {
    eyebrow: "Qué resolvemos",
    title: "Problemas operativos que parecen normales hasta que empiezan a costar ventas, tiempo y foco.",
    description:
      "Si tu equipo todavía depende de copiar, perseguir, reenviar o preguntar para saber qué sigue, el proceso ya está pidiendo una capa de sistema.",
    items: [
      {
        title: "Leads que se pierden entre formularios, inboxes y chats",
        description:
          "Centralizamos captura, clasificación y asignación para que cada oportunidad entre al flujo correcto desde el primer minuto."
      },
      {
        title: "Captura manual en Excel o múltiples hojas sin dueño claro",
        description:
          "Reducimos doble captura y consolidamos la información donde sí se puede operar y medir."
      },
      {
        title: "Seguimientos tardíos o inconsistentes",
        description:
          "Disparamos mensajes, recordatorios y tareas de forma automática según prioridad, etapa o tiempo sin respuesta."
      },
      {
        title: "Datos dispersos entre herramientas",
        description:
          "Conectamos fuentes y normalizamos eventos para que ventas, operación y dirección trabajen con la misma señal."
      },
      {
        title: "Procesos que sólo funcionan si cierta persona está disponible",
        description:
          "Diseñamos handoffs claros y automatizaciones que reducen dependencia individual y riesgo operativo."
      }
    ]
  },
  scenarios: {
    eyebrow: "Casos / escenarios",
    title: "Ejemplos de flujos que implementamos con frecuencia.",
    description:
      "No son promesas abstractas. Son escenarios operativos concretos que suelen generar impacto rápido cuando se resuelven bien.",
    items: [
      {
        title: "Cotizaciones automáticas",
        summary:
          "Un formulario captura variables clave, valida datos y dispara una cotización base o una tarea lista para revisión comercial.",
        outcome: "Menos tiempo administrativo y respuesta inicial mucho más rápida.",
        stack: ["Formulario", "n8n", "Email", "CRM"]
      },
      {
        title: "Formularios conectados a CRM",
        summary:
          "Cada envío crea o actualiza contactos, clasifica origen e intención y asigna owner o pipeline automáticamente.",
        outcome: "Entrada limpia al CRM y menos leads perdidos por captura incompleta.",
        stack: ["Landing", "Webhook", "CRM", "Routing"]
      },
      {
        title: "Seguimiento automático de prospectos",
        summary:
          "Secuencias de contacto, recordatorios y alertas se activan según comportamiento, etapa o inactividad.",
        outcome: "Seguimiento constante sin depender de memoria o tareas manuales.",
        stack: ["CRM", "n8n", "Email", "WhatsApp"]
      },
      {
        title: "Alertas y aprobación interna",
        summary:
          "Cuando un caso supera un umbral, el sistema notifica, solicita aprobación y deja registro de la decisión tomada.",
        outcome: "Menos fricción entre equipos y tiempos de respuesta internos más cortos.",
        stack: ["Slack", "Email", "n8n", "Dashboard"]
      }
    ]
  },
  faq: {
    eyebrow: "FAQ",
    title: "Preguntas normales antes de mover un proceso crítico.",
    description:
      "La mayoría de las conversaciones empieza aquí: alcance, tiempos, herramientas y qué tanto se necesita cambiar para que funcione.",
    items: [
      {
        question: "¿Necesitamos cambiar todas nuestras herramientas para automatizar?",
        answer:
          "No. Normalmente trabajamos sobre el stack existente y conectamos lo que ya usan. Sólo recomendamos cambiar algo si hoy introduce demasiada fricción o limita una parte crítica del flujo."
      },
      {
        question: "¿n8n sirve para una pyme o es sólo para operaciones complejas?",
        answer:
          "Sirve muy bien para pymes porque permite construir automatizaciones útiles sin una capa pesada de software a medida. La clave está en diseñar bien el proceso, no en acumular nodos."
      },
      {
        question: "¿Cuánto tarda una implementación?",
        answer:
          "Depende del flujo, pero un caso acotado puede quedar operativo en pocas semanas. Empezamos por el proceso con más fricción o mayor retorno y construimos desde ahí."
      },
      {
        question: "¿También pueden diseñar la landing o el formulario de entrada?",
        answer:
          "Sí. Podemos trabajar la parte de conversión y captura para que el frontend ya nazca conectado al pipeline, en vez de dejar la automatización para después."
      },
      {
        question: "¿Qué pasa si el proceso cambia después?",
        answer:
          "Lo normal es que cambie. Por eso planteamos flujos modulares y una fase de iteración para ajustar reglas, campos, rutas o alertas conforme madura la operación."
      }
    ]
  },
  contact: {
    eyebrow: "Contacto",
    title: "Si hay un proceso que hoy depende de seguimiento manual, ya hay algo que podemos mejorar.",
    description:
      "Cuéntanos qué parte de tu operación se atora, dónde se pierde información o qué tarea nadie quiere seguir haciendo a mano.",
    primaryCta: {
      label: "Agendar llamada",
      href: "mailto:hola@fluxops.studio?subject=Agendar%20llamada%20con%20FluxOps"
    },
    secondaryCta: {
      label: "Escribir por email",
      href: "mailto:hola@fluxops.studio",
      variant: "secondary"
    },
    channels: [
      {
        label: "Email",
        value: "hola@fluxops.studio",
        href: "mailto:hola@fluxops.studio"
      },
      {
        label: "LinkedIn",
        value: "FluxOps Studio",
        href: "https://www.linkedin.com"
      },
      {
        label: "Cobertura",
        value: "Implementación remota para equipos en LATAM y España"
      }
    ],
    form: {
      submitLabel: "Enviar consulta",
      successMessage: "Mensaje enviado. Revisa el endpoint del formulario si quieres conectarlo a n8n.",
      errorMessage: "No se pudo enviar. Verifica el endpoint configurado para este template.",
      disclaimer:
        "Este template deja el formulario listo para conectarlo a tu webhook o herramienta de intake.",
      fields: [
        {
          name: "name",
          label: "Nombre",
          type: "text",
          required: true,
          placeholder: "Tu nombre",
          autocomplete: "name"
        },
        {
          name: "company",
          label: "Empresa",
          type: "text",
          required: true,
          placeholder: "Nombre de la empresa",
          autocomplete: "organization"
        },
        {
          name: "email",
          label: "Correo",
          type: "email",
          required: true,
          placeholder: "tu@empresa.com",
          autocomplete: "email"
        },
        {
          name: "phone",
          label: "Teléfono",
          type: "tel",
          placeholder: "Opcional",
          autocomplete: "tel"
        },
        {
          name: "message",
          label: "¿Qué proceso quieres automatizar?",
          type: "textarea",
          required: true,
          placeholder: "Ej. Los leads entran por web y WhatsApp, luego alguien los copia a Excel y el seguimiento llega tarde."
        }
      ]
    }
  },
  footer: {
    shortDescription:
      "FluxOps diseña automatizaciones, integraciones y sistemas livianos para operar con menos fricción y más trazabilidad.",
    links: [
      { label: "Servicios", href: "#servicios" },
      { label: "Proceso", href: "#proceso" },
      { label: "Casos", href: "#casos" },
      { label: "FAQ", href: "#faq" },
      { label: "Contacto", href: "#contacto" }
    ],
    legalLinks: [
      { label: "Aviso de privacidad", href: "#" },
      { label: "Términos", href: "#" }
    ]
  }
};
