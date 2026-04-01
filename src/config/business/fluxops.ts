import type { LandingConfig } from "../../types/landing";

export const fluxOpsConfig: LandingConfig = {
  site: {
    language: "es",
    businessName: "FluxOps",
    legalName: "FluxOps Studio",
    tagline: "Automatización e integración de procesos para operaciones comerciales y administrativas.",
    metaTitle: "FluxOps | Automatización de procesos, integraciones y landing pages conectadas",
    metaDescription:
      "Automatizamos procesos con n8n, conectamos formularios, CRM, notificaciones y dashboards, y diseñamos landing pages conectadas a flujos reales de seguimiento.",
    city: "Trabajo remoto para equipos en LATAM y España"
  },
  brand: {
    logoText: "FluxOps"
  },
  theme: {
    colors: {
      bg: "#071317",
      surface: "#0c1b20",
      surfaceStrong: "#10272d",
      text: "#e8f7f7",
      textMuted: "#9bb6bb",
      brand: "#54d3d2",
      accent: "#7ce7ff",
      border: "#1d3940",
      highlight: "#16343b"
    },
    fonts: {
      heading: "'Manrope', sans-serif",
      body: "'Manrope', sans-serif"
    },
    heroStyle: "full-bleed"
  },
  navigation: {
    items: [
      { label: "Servicios", href: "#servicios" },
      { label: "Proceso", href: "#proceso" },
      { label: "Resultados", href: "#resultados" },
      { label: "FAQ", href: "#faq" },
      { label: "Contacto", href: "#contacto" }
    ],
    primaryCta: { label: "Agendar llamada", href: "#contacto" }
  },
  hero: {
    eyebrow: "Automatización operativa para equipos que quieren vender y ejecutar con menos fricción",
    headline: "Conectamos procesos, herramientas y seguimiento para que tu operación deje de depender de tareas manuales.",
    subheadline:
      "Implementamos automatizaciones con n8n, landing pages conectadas a workflows, intake de leads, notificaciones, CRM, dashboards y procesos internos simples de operar.",
    primaryCta: { label: "Agendar llamada", href: "#contacto" },
    secondaryCta: { label: "Ver servicios", href: "#servicios", variant: "secondary" },
    highlights: [
      "n8n, formularios, CRM y notificaciones en un mismo flujo",
      "Menos trabajo manual y menos errores operativos",
      "Sistemas claros para equipos pequeños y medianos"
    ],
    metrics: [
      { value: "Menos retrabajo", label: "al eliminar capturas repetidas y pasos manuales" },
      { value: "Más velocidad", label: "en atención, seguimiento y respuesta comercial" },
      { value: "Más control", label: "con procesos centralizados y visibles" }
    ],
    heroImage: {
      src: "/images/businesses/accounting-firm/hero-accounting.svg",
      alt: "Visual temporal del sistema FluxOps. Sustituir por arte o mockup final."
    }
  },
  trust: {
    title: "Diseñado para operaciones que necesitan claridad, velocidad y menos fricción diaria",
    badges: [
      "Automatización con n8n",
      "Intake de leads y formularios",
      "Conexión entre herramientas",
      "Procesos internos digitalizados"
    ],
    metrics: [
      { value: "Leads", label: "captura y seguimiento conectados desde el primer contacto" },
      { value: "Operación", label: "menos dependencia de hojas y tareas manuales" },
      { value: "Datos", label: "información centralizada para actuar más rápido" }
    ]
  },
  services: {
    eyebrow: "Servicios",
    title: "Servicios pensados para convertir procesos sueltos en sistemas simples de operar.",
    description:
      "Trabajamos en los puntos donde más tiempo se pierde: captura de leads, seguimiento, handoffs internos, notificaciones, visibilidad operativa e integración entre herramientas.",
    items: [
      {
        title: "Automatización con n8n",
        description:
          "Diseñamos workflows para mover información, disparar acciones y reducir pasos manuales en ventas, operación y administración.",
        bullets: ["Triggers, validaciones y lógica de negocio", "Integración con herramientas existentes"]
      },
      {
        title: "Landing pages conectadas",
        description:
          "Creamos landings orientadas a conversión que no terminan en un formulario aislado: quedan conectadas a tu CRM, notificaciones y seguimiento.",
        bullets: ["Captura clara y orientada a intención", "Conexión a automatizaciones desde el primer contacto"]
      },
      {
        title: "Integración de formularios y leads",
        description:
          "Centralizamos entradas desde web, campañas, formularios o canales internos para que los leads lleguen limpios y asignados al flujo correcto.",
        bullets: ["Intake, clasificación y routing", "Menos pérdida de oportunidades"]
      },
      {
        title: "Notificaciones automáticas",
        description:
          "Activamos alertas, recordatorios y seguimientos automáticos para que cada área reciba la información correcta en el momento correcto.",
        bullets: ["Email, CRM, WhatsApp o Slack", "Seguimiento sin depender de memoria humana"]
      },
      {
        title: "Conexión entre herramientas",
        description:
          "Unimos CRM, formularios, hojas, paneles, email o sistemas internos para reducir duplicidad, errores y falta de visibilidad.",
        bullets: ["Sincronización útil entre plataformas", "Menos trabajo manual entre equipos"]
      },
      {
        title: "Dashboards y flujos operativos a medida",
        description:
          "Construimos vistas y flujos simples para saber qué entró, qué se atendió, qué está pendiente y dónde se está atorando la operación.",
        bullets: ["Visibilidad para equipos y dirección", "Procesos más fáciles de operar y mejorar"]
      }
    ],
    visual: {
      src: "/images/businesses/accounting-firm/services-accounting.svg",
      alt: "Visual temporal para servicios FluxOps. Sustituir por arte final."
    }
  },
  about: {
    eyebrow: "Por qué FluxOps",
    title: "Ayudamos a digitalizar operaciones sin volverlas más complejas.",
    paragraphs: [
      "Muchos equipos crecen con procesos que funcionan a medias: formularios que no conectan con nada, leads que se reparten manualmente, seguimientos que dependen de recordatorios y datos dispersos en varias herramientas.",
      "FluxOps interviene ahí. Diseñamos sistemas ligeros para que la operación sea más clara, más rápida y menos dependiente de tareas repetitivas o personas específicas."
    ],
    bullets: [
      "Enfoque técnico con criterio de negocio",
      "Procesos pensados para operar, no sólo para verse bien",
      "Implementaciones claras para equipos pequeños y medianos"
    ],
    stats: [
      { value: "Tiempo", label: "ahorrado en tareas manuales repetitivas" },
      { value: "Orden", label: "en captura, seguimiento y handoffs" },
      { value: "Control", label: "sobre procesos y datos operativos" }
    ],
    image: {
      src: "/images/businesses/accounting-firm/about-accounting.svg",
      alt: "Visual temporal de trabajo operativo para FluxOps."
    }
  },
  process: {
    eyebrow: "Cómo trabajamos",
    title: "Primero entendemos el proceso. Luego automatizamos lo que realmente conviene.",
    description:
      "No empezamos por herramientas. Empezamos por detectar dónde se pierde tiempo, dónde se generan errores y qué parte del flujo necesita ser más simple.",
    steps: [
      {
        title: "1. Diagnóstico del flujo actual",
        description:
          "Revisamos cómo entran los datos, quién hace qué, qué se repite a mano y dónde se pierde seguimiento."
      },
      {
        title: "2. Diseño de la solución",
        description:
          "Definimos el flujo, las integraciones, las validaciones y los puntos de automatización que más impacto pueden tener."
      },
      {
        title: "3. Implementación y conexión",
        description:
          "Configuramos n8n, formularios, CRM, notificaciones y herramientas relacionadas para que el proceso quede operando de forma integrada."
      },
      {
        title: "4. Ajuste y mejora",
        description:
          "Medimos cómo funciona en operación real y afinamos el sistema para que sea estable, claro y fácil de mantener."
      }
    ]
  },
  testimonials: {
    eyebrow: "Resultados",
    title: "Lo que buscan nuestros clientes no es más software: es menos fricción operativa.",
    description:
      "FluxOps ayuda a equipos que quieren vender mejor, responder más rápido y operar con menos dependencia de pasos manuales.",
    items: [
      {
        quote:
          "Centralizamos la captura de leads y el seguimiento dejó de depender de revisar varias fuentes a mano.",
        name: "Captación más ordenada",
        role: "Resultado típico"
      },
      {
        quote:
          "Al conectar formularios, CRM y notificaciones, el equipo responde más rápido y comete menos errores en el proceso.",
        name: "Seguimiento más consistente",
        role: "Resultado típico"
      },
      {
        quote:
          "Digitalizar tareas repetitivas libera tiempo para operación comercial y reduce cuellos de botella internos.",
        name: "Operación más simple",
        role: "Resultado típico"
      }
    ]
  },
  faq: {
    eyebrow: "Preguntas frecuentes",
    title: "Preguntas normales antes de automatizar un proceso importante.",
    description:
      "Estas son algunas de las dudas más comunes cuando una empresa quiere ordenar captura, seguimiento y operación sin cambiar todo de golpe.",
    items: [
      {
        question: "¿Qué tipo de procesos automatizan?",
        answer:
          "Automatizamos procesos comerciales, operativos y administrativos donde hay captura manual, seguimiento repetitivo, notificaciones, handoffs entre personas o datos dispersos entre herramientas."
      },
      {
        question: "¿Cuánto tarda un proyecto?",
        answer:
          "Depende del alcance, pero muchos proyectos pueden plantearse en fases. Empezamos por el flujo con mayor impacto para que el equipo vea valor rápido y luego iteramos."
      },
      {
        question: "¿Trabajan con negocios pequeños?",
        answer:
          "Sí. De hecho, equipos pequeños y medianos suelen beneficiarse mucho cuando eliminan tareas manuales y ordenan mejor sus procesos."
      },
      {
        question: "¿Integran formularios, CRM o WhatsApp?",
        answer:
          "Sí. Podemos conectar formularios, CRM, email, notificaciones y canales como WhatsApp según el flujo que necesite tu operación."
      },
      {
        question: "¿También hacen landing pages?",
        answer:
          "Sí. Diseñamos landing pages pensadas para captar mejor y para conectarse con automatizaciones reales, no como piezas aisladas."
      },
      {
        question: "¿Pueden modernizar procesos sin reemplazar todo el sistema existente?",
        answer:
          "Sí. En muchos casos el mejor enfoque es integrar lo que ya funciona, corregir los cuellos de botella y automatizar puntos clave sin rehacer toda la operación."
      }
    ]
  },
  cta: {
    title: "Si hoy tu operación depende de tareas manuales, hay espacio real para mejorar.",
    description:
      "Cuéntanos qué parte del proceso te hace perder más tiempo y diseñamos una solución simple para que el flujo funcione mejor.",
    primaryCta: { label: "Agendar llamada", href: "#contacto" },
    secondaryCta: { label: "Ver servicios", href: "#servicios", variant: "secondary" }
  },
  contact: {
    eyebrow: "Contacto",
    title: "Cuéntanos qué proceso quieres ordenar, conectar o automatizar.",
    description:
      "Podemos ayudarte a mejorar captura de leads, seguimiento, operaciones internas o integración entre herramientas sin complicar más tu stack.",
    phone: "+34 600 000 000",
    email: "hola@fluxops.studio",
    whatsapp: "+34 600 000 000",
    address: "Implementación remota",
    hours: ["Lunes a viernes", "9:00 a 18:00"],
    mapLabel: "Trabajamos en remoto con empresas de distintos sectores",
    socialLinks: [
      { label: "LinkedIn", href: "#" },
      { label: "Email", href: "mailto:hola@fluxops.studio" }
    ],
    form: {
      submitLabel: "Enviar consulta",
      disclaimer: "Tus datos se usarán solo para responder esta solicitud.",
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
          label: "¿Qué proceso quieres mejorar?",
          type: "textarea",
          required: true,
          placeholder: "Ej. Captura de leads, seguimiento, integración con CRM, notificaciones o flujo interno"
        }
      ]
    }
  },
  footer: {
    shortDescription:
      "FluxOps diseña sistemas ligeros para automatizar procesos, conectar herramientas y operar con más orden, menos errores y menos trabajo manual.",
    links: [
      { label: "Servicios", href: "#servicios" },
      { label: "Proceso", href: "#proceso" },
      { label: "Resultados", href: "#resultados" },
      { label: "FAQ", href: "#faq" },
      { label: "Contacto", href: "#contacto" }
    ],
    legalLinks: [
      { label: "Aviso de privacidad", href: "#" },
      { label: "Términos", href: "#" }
    ]
  }
};
