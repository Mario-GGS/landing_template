import type { LandingConfig } from "../../types/landing";

export const fluxOpsConfig: LandingConfig = {
  site: {
    language: "es",
    businessName: "FluxOps",
    legalName: "FluxOps Studio",
    tagline: "Sistemas de automatización, integraciones y operaciones conectadas.",
    metaTitle: "FluxOps | Sistemas de automatización en movimiento",
    metaDescription:
      "FluxOps diseña automatizaciones con n8n, integraciones, intake comercial y sistemas operativos conectados para equipos que necesitan mover datos y decisiones sin fricción."
  },
  brand: {
    logoText: "FluxOps",
    activeVariant: "signal",
    logoVariants: {
      signal: {
        name: "Signal",
        markBg: "#071018",
        markStroke: "#68f0ff",
        markDot: "#8c5bff",
        wordmark: "#effdff"
      },
      ultraviolet: {
        name: "Ultraviolet",
        markBg: "#100a1f",
        markStroke: "#ab7dff",
        markDot: "#4de8ff",
        wordmark: "#f8f4ff"
      }
    }
  },
  theme: {
    colors: {
      bg: "#050505",
      surface: "#0b0f16",
      surfaceStrong: "#111827",
      text: "#f5fbff",
      textMuted: "#8ea0b9",
      brand: "#4de8ff",
      brandStrong: "#2ab6ff",
      accent: "#8c5bff",
      accentSoft: "#1a1232",
      border: "#1f2b42",
      grid: "rgba(77, 232, 255, 0.10)",
      glow: "rgba(77, 232, 255, 0.18)"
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
    eyebrow: "automation systems / orchestration / operating flows",
    headline: "Automatizamos procesos para que tu operación funcione como un sistema en ejecución.",
    subheadline:
      "n8n, integraciones internas, intake comercial, dashboards operativos y landing pages conectadas a automatización. Diseñamos flujos que capturan, enrutan, notifican y siguen sin fricción manual.",
    primaryCta: {
      label: "Agendar llamada",
      href: "#contacto"
    },
    secondaryCta: {
      label: "Explorar sistema",
      href: "#servicios",
      variant: "secondary"
    },
    highlights: [
      "Procesos conectados",
      "Follow-up automático",
      "Visibilidad operativa",
      "Sistemas ligeros"
    ],
    stats: [
      { value: "capture", label: "los datos entran una vez y fluyen al sistema correcto" },
      { value: "route", label: "cada evento dispara tareas, alertas o decisiones" },
      { value: "close", label: "seguimiento y operación siguen corriendo sin perseguir" }
    ]
  },
  trust: {
    items: [
      "n8n orchestration",
      "crm intake",
      "landing to workflow",
      "ops visibility"
    ]
  },
  services: {
    eyebrow: "Servicios",
    title: "Capas de automatización para capturar, mover y accionar información.",
    description:
      "Cada bloque del sistema responde a un punto de fricción real. No son features sueltas: son módulos de operación conectada.",
    items: [
      {
        index: "01",
        title: "Automatización con n8n",
        description:
          "Flujos con lógica, branching, webhooks, enriquecimiento de datos y tareas encadenadas entre sistemas.",
        bullets: ["Orquestación operativa", "Triggers y acciones conectadas"]
      },
      {
        index: "02",
        title: "Integraciones entre herramientas",
        description:
          "Conectamos CRM, formularios, mensajería, hojas de cálculo, email y herramientas internas para que la operación deje de depender de copiar y pegar.",
        bullets: ["Sincronización útil", "Menos datos dispersos"]
      },
      {
        index: "03",
        title: "Landing pages conectadas",
        description:
          "Diseñamos páginas y experiencias de captura donde cada envío clasifica, enruta y dispara seguimiento real desde el primer contacto.",
        bullets: ["Conversión + automatización", "Intake y segmentación"]
      },
      {
        index: "04",
        title: "Formularios y pipelines automáticos",
        description:
          "Intake inteligente, validación, scoring, asignación y creación automática de registros o tareas.",
        bullets: ["Menos retrabajo", "Más velocidad de respuesta"]
      },
      {
        index: "05",
        title: "Dashboards operativos",
        description:
          "Paneles para ver qué entró, qué está en riesgo, quién tiene el siguiente paso y dónde se atoró el flujo.",
        bullets: ["Señal clara", "Seguimiento accionable"]
      },
      {
        index: "06",
        title: "Optimización de procesos internos",
        description:
          "Analizamos el proceso actual, detectamos puntos de falla y rediseñamos el sistema para reducir dependencia humana.",
        bullets: ["Diagnóstico de fricción", "Mejora continua"]
      }
    ]
  },
  process: {
    eyebrow: "Proceso",
    title: "Entramos al flujo, lo desarmamos y lo volvemos a correr mejor.",
    description:
      "El trabajo se parece más a intervenir un sistema vivo que a entregar una página corporativa.",
    steps: [
      {
        title: "Descubrimiento del proceso",
        description:
          "Mapeamos entradas, responsables, handoffs, tiempos muertos y excepciones para entender cómo corre hoy la operación.",
        detail: "Observamos fricción, puntos manuales y dependencias ocultas."
      },
      {
        title: "Diseño del flujo",
        description:
          "Definimos la arquitectura de eventos, reglas, validaciones y canales que sostienen el sistema automatizado.",
        detail: "Diseño de data flow, triggers y estados de decisión."
      },
      {
        title: "Implementación e integración",
        description:
          "Construimos automatizaciones, conectamos herramientas, configuramos alertas y dejamos cada capa operando.",
        detail: "n8n, CRM, forms, dashboards, notificaciones y lógica."
      },
      {
        title: "Iteración y mejora",
        description:
          "Medimos, ajustamos y expandimos para que el sistema siga siendo útil cuando el negocio cambia.",
        detail: "Optimización continua basada en operación real."
      }
    ]
  },
  problems: {
    eyebrow: "Qué resolvemos",
    title: "Puntos de fricción que frenan el sistema aunque el equipo ya los vea como normales.",
    description:
      "Cuando el proceso depende de revisar inboxes, copiar datos, preguntar estados o recordar seguimientos, todavía no está corriendo como sistema.",
    items: [
      {
        title: "Leads que se pierden entre formularios, correo y chats",
        description:
          "Captura centralizada, routing automático y seguimiento inmediato para que nada quede flotando."
      },
      {
        title: "Datos que viven en Excel, notas sueltas o varias herramientas sin sincronía",
        description:
          "Consolidamos eventos y campos para que ventas y operación trabajen con la misma señal."
      },
      {
        title: "Seguimientos tardíos porque alguien tenía que acordarse",
        description:
          "Recordatorios, secuencias y alertas disparadas por reglas, tiempo o comportamiento."
      },
      {
        title: "Procesos que sólo funcionan si cierta persona está conectada",
        description:
          "Automatización, handoffs claros y trazabilidad para bajar el riesgo operativo."
      },
      {
        title: "Operación sin visibilidad de qué entró, qué avanzó y qué se estancó",
        description:
          "Paneles y estados útiles para leer el sistema en tiempo real."
      }
    ]
  },
  scenarios: {
    eyebrow: "Casos",
    title: "Escenarios donde la automatización cambia el ritmo del equipo.",
    description:
      "Casos frecuentes donde una capa de sistema bien diseñada elimina fricción y acelera respuesta.",
    items: [
      {
        title: "Cotizaciones automáticas",
        summary:
          "El usuario completa variables clave, el sistema valida, calcula y dispara una salida comercial o tarea de revisión.",
        outcome: "Menos tiempo administrativo, respuesta inicial mucho más rápida.",
        stack: ["form", "n8n", "email", "crm"]
      },
      {
        title: "Formularios conectados a CRM",
        summary:
          "Cada envío crea o actualiza registros, clasifica origen y asigna owner o pipeline automáticamente.",
        outcome: "Entrada limpia al CRM y menos pérdida por captura deficiente.",
        stack: ["landing", "webhook", "crm", "routing"]
      },
      {
        title: "Seguimiento automático de prospectos",
        summary:
          "Secuencias y recordatorios se activan según etapa, respuesta o inactividad para sostener el ritmo comercial.",
        outcome: "Seguimiento constante sin depender de memoria humana.",
        stack: ["crm", "n8n", "email", "whatsapp"]
      },
      {
        title: "Alertas y aprobación interna",
        summary:
          "Cuando un caso cruza un umbral, el sistema alerta, solicita validación y registra la decisión tomada.",
        outcome: "Menos cuellos internos y mejor coordinación entre áreas.",
        stack: ["slack", "email", "n8n", "dashboard"]
      }
    ]
  },
  faq: {
    eyebrow: "FAQ",
    title: "Preguntas antes de intervenir un flujo que ya toca ventas u operación.",
    description:
      "El objetivo no es meter complejidad visual o técnica, sino hacer que el sistema corra mejor.",
    items: [
      {
        question: "¿Necesitamos cambiar todo el stack para automatizar?",
        answer:
          "No. Normalmente integramos lo que ya usan y sólo proponemos reemplazos si una herramienta está bloqueando una parte crítica del flujo."
      },
      {
        question: "¿Esto aplica sólo para equipos grandes?",
        answer:
          "No. Justamente equipos pequeños y medianos ganan mucho cuando dejan de depender de tareas manuales repetitivas."
      },
      {
        question: "¿Pueden diseñar también la captura de entrada?",
        answer:
          "Sí. Landing, formulario e intake pueden diseñarse como parte del sistema para que el frontend ya nazca conectado al flujo."
      },
      {
        question: "¿Cuánto tarda una primera implementación útil?",
        answer:
          "Depende del alcance, pero un flujo prioritario bien delimitado puede estar operando en pocas semanas."
      },
      {
        question: "¿Qué pasa si luego cambian nuestras reglas o proceso?",
        answer:
          "Lo normal es que cambie. Por eso estructuramos los flujos para iterar, no para quedar congelados."
      }
    ]
  },
  contact: {
    eyebrow: "Contacto",
    title: "Si tu operación hoy depende de perseguir datos, ya hay un sistema por diseñar.",
    description:
      "Cuéntanos qué proceso se atora, dónde se pierde la señal o qué parte del equipo sigue operando a mano.",
    primaryCta: {
      label: "Agendar llamada",
      href: "mailto:hola@fluxops.studio?subject=Agendar%20llamada%20con%20FluxOps"
    },
    secondaryCta: {
      label: "Enviar email",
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
        label: "Stack",
        value: "n8n / CRM / forms / dashboards / messaging"
      },
      {
        label: "Cobertura",
        value: "LATAM + España / implementación remota"
      }
    ],
    form: {
      submitLabel: "Enviar consulta",
      successMessage: "Template listo. Conecta el endpoint del formulario para enviarlo al sistema real.",
      errorMessage: "No se pudo enviar. Revisa el endpoint configurado para este template.",
      disclaimer:
        "El formulario queda listo para conectarse a tu webhook, CRM intake o flujo de n8n.",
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
          label: "¿Qué quieres automatizar?",
          type: "textarea",
          required: true,
          placeholder: "Ej. Entradas desde formulario y WhatsApp, asignación a CRM y follow-up automático."
        }
      ]
    }
  },
  footer: {
    shortDescription:
      "Sistemas de automatización en movimiento para equipos que necesitan capturar, enrutar y ejecutar sin trabajo manual innecesario.",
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
