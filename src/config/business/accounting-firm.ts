import type { LandingConfig } from "../../types/landing";

export const accountingFirmConfig: LandingConfig = {
  site: {
    language: "es-MX",
    businessName: "Norte Contable",
    legalName: "Norte Contable S.C.",
    tagline: "Despacho contable para negocios que necesitan orden y claridad.",
    metaTitle:
      "Norte Contable | Contabilidad, impuestos y facturación para negocios en México",
    metaDescription:
      "Despacho contable para pymes, profesionistas y negocios locales. Apoyo en contabilidad, impuestos, facturación y cumplimiento fiscal con atención clara y profesional.",
    city: "Monterrey, Nuevo León"
  },
  brand: {
    logoText: "Norte Contable"
  },
  theme: {
    colors: {
      bg: "#f4efe6",
      surface: "#fbf7f1",
      surfaceStrong: "#ebe2d6",
      text: "#1e2a33",
      textMuted: "#5f6a70",
      brand: "#223646",
      accent: "#7b8660",
      border: "#d7ccbf",
      highlight: "#cdb38b"
    },
    fonts: {
      heading: "'Cormorant Garamond', serif",
      body: "'Manrope', sans-serif"
    },
    heroStyle: "editorial-split"
  },
  navigation: {
    items: [
      { label: "Servicios", href: "#servicios" },
      { label: "Cómo trabajamos", href: "#proceso" },
      { label: "Preguntas", href: "#faq" },
      { label: "Contacto", href: "#contacto" }
    ],
    primaryCta: { label: "Agenda una asesoría", href: "#contacto" }
  },
  hero: {
    eyebrow: "Despacho contable para pymes y profesionistas",
    headline: "Contabilidad clara, cumplimiento fiscal y más orden para tu negocio",
    subheadline:
      "Ayudamos a empresas, personas físicas con actividad empresarial y profesionistas en México a mantener impuestos, facturación y contabilidad al día, con atención cercana y criterio profesional.",
    primaryCta: { label: "Agenda una asesoría", href: "#contacto" },
    secondaryCta: { label: "Ver servicios", href: "#servicios", variant: "secondary" },
    highlights: [
      "Atención para pymes y negocios locales",
      "Seguimiento puntual de obligaciones fiscales",
      "Explicaciones claras, sin tecnicismos innecesarios"
    ],
    metrics: [
      { value: "10+", label: "años de experiencia" },
      { value: "250+", label: "clientes atendidos" },
      { value: "24 h", label: "respuesta en horario hábil" }
    ],
    heroImage: {
      src: "/images/businesses/accounting-firm/hero-accounting.svg",
      alt: "Asesor contable revisando documentación financiera con una clienta en una oficina profesional."
    }
  },
  trust: {
    title: "Confianza construida con seguimiento, claridad y cumplimiento",
    badges: [
      "Atención para negocios locales",
      "Acompañamiento mensual",
      "Revisión preventiva",
      "Comunicación directa"
    ],
    metrics: [
      { value: "SAT", label: "orientación para cumplimiento y regularización" },
      { value: "CFDI", label: "control y apoyo en facturación electrónica" },
      { value: "Nómina", label: "seguimiento de obligaciones patronales" }
    ]
  },
  services: {
    eyebrow: "Servicios",
    title: "Servicios contables para operar con más tranquilidad",
    description:
      "Desde la contabilidad mensual hasta la facturación y el cumplimiento fiscal, te ayudamos a mantener orden administrativo y una operación más predecible.",
    items: [
      {
        title: "Contabilidad mensual",
        description:
          "Registro, clasificación y control de operaciones para que tu información esté actualizada y lista para revisión.",
        bullets: ["Pólizas y conciliaciones", "Control de información mensual"]
      },
      {
        title: "Declaraciones e impuestos",
        description:
          "Presentación y seguimiento de declaraciones mensuales y anuales para reducir errores, atrasos y contingencias.",
        bullets: ["Declaraciones periódicas", "Seguimiento de obligaciones"]
      },
      {
        title: "Facturación electrónica",
        description:
          "Apoyo en emisión, revisión y control de CFDI para mantener la operación administrativa en orden.",
        bullets: ["Revisión de comprobantes", "Orden documental"]
      },
      {
        title: "Cumplimiento fiscal",
        description:
          "Revisión de estatus, pendientes y obligaciones para ayudarte a operar con mayor certeza ante la autoridad.",
        bullets: ["Diagnóstico de situación", "Enfoque preventivo"]
      },
      {
        title: "Nómina y obligaciones patronales",
        description:
          "Gestión y seguimiento de nómina, movimientos e incidencias relacionadas con tu equipo de trabajo.",
        bullets: ["Altas y bajas", "Cálculo y control"]
      },
      {
        title: "Asesoría contable y fiscal",
        description:
          "Orientación práctica para resolver dudas, revisar movimientos y tomar decisiones con respaldo profesional.",
        bullets: ["Acompañamiento consultivo", "Respuesta clara y puntual"]
      }
    ],
    visual: {
      src: "/images/businesses/accounting-firm/services-accounting.svg",
      alt: "Espacio de trabajo contable con documentos organizados, laptop y materiales de oficina discretos."
    }
  },
  about: {
    eyebrow: "Nosotros",
    title: "Un despacho que combina orden, cercanía y criterio técnico",
    paragraphs: [
      "Sabemos que para muchos negocios la contabilidad y los impuestos se vuelven una carga cuando falta seguimiento, claridad o tiempo para atenderlos. Por eso trabajamos con procesos claros, comunicación directa y revisión constante.",
      "Nuestro enfoque es ayudarte a mantener tu operación en regla, con información entendible y atención oportuna. Más que entregar reportes, buscamos darte tranquilidad y control sobre la parte contable y fiscal de tu negocio."
    ],
    bullets: [
      "Atención cercana y seguimiento real",
      "Información clara para tomar decisiones",
      "Cumplimiento puntual con enfoque preventivo"
    ],
    stats: [
      { value: "Mensual", label: "seguimiento operativo" },
      { value: "Directo", label: "contacto con tu contador" },
      { value: "Claro", label: "lenguaje comprensible" }
    ],
    image: {
      src: "/images/businesses/accounting-firm/about-accounting.svg",
      alt: "Contadora experimentada en una oficina sobria y ordenada, con expresión atenta y profesional."
    }
  },
  process: {
    eyebrow: "Cómo trabajamos",
    title: "Un proceso simple para darte claridad desde el inicio",
    description:
      "Priorizamos revisar tu situación real, ordenar pendientes y definir un seguimiento que sí sea sostenible para tu operación.",
    steps: [
      {
        title: "1. Revisamos tu situación",
        description:
          "Conocemos tu actividad, obligaciones y pendientes para entender dónde estás y qué necesitas resolver primero."
      },
      {
        title: "2. Definimos el alcance",
        description:
          "Aterrizamos servicios, calendario y flujo de información para que todo tenga un proceso claro desde el inicio."
      },
      {
        title: "3. Ordenamos y damos seguimiento",
        description:
          "Ponemos en marcha la operación contable y fiscal con revisiones periódicas, recordatorios y atención puntual."
      },
      {
        title: "4. Te mantenemos informado",
        description:
          "Recibes claridad sobre avances, entregables y decisiones importantes sin tener que perseguir respuestas."
      }
    ]
  },
  testimonials: {
    eyebrow: "Clientes",
    title: "La tranquilidad también se nota en cómo operan nuestros clientes",
    description:
      "Negocios que necesitaban más orden, menos incertidumbre y una relación más clara con su contabilidad.",
    items: [
      {
        quote:
          "Antes teníamos atrasos con facturación y declaraciones. Ahora llevamos mucho más orden y sabemos exactamente qué se tiene que presentar y cuándo.",
        name: "Mariana López",
        role: "Dueña",
        company: "Negocio comercial"
      },
      {
        quote:
          "Nos ayudaron a organizar la contabilidad y a aclarar varias dudas fiscales que veníamos arrastrando. La atención ha sido clara y muy profesional.",
        name: "Jorge Ramírez",
        role: "Director",
        company: "Pyme de servicios"
      },
      {
        quote:
          "Lo que más valoro es la tranquilidad. Responden rápido, explican bien y nos ayudan a mantener todo al corriente sin complicaciones innecesarias.",
        name: "Alejandra Hernández",
        role: "Profesionista independiente"
      }
    ]
  },
  faq: {
    eyebrow: "Preguntas frecuentes",
    title: "Dudas comunes antes de empezar",
    description:
      "Resolvemos preguntas frecuentes para que puedas evaluar si este acompañamiento hace sentido para tu negocio.",
    items: [
      {
        question: "¿Qué tipo de clientes atienden?",
        answer:
          "Trabajamos con pymes, negocios locales, profesionistas y personas físicas con actividad empresarial que necesitan apoyo contable, fiscal y administrativo."
      },
      {
        question: "¿Me pueden ayudar si tengo atrasos con impuestos o declaraciones?",
        answer:
          "Sí. Primero revisamos tu situación actual, identificamos pendientes y te proponemos una ruta de regularización con claridad sobre los siguientes pasos."
      },
      {
        question: "¿También apoyan con facturación electrónica?",
        answer:
          "Sí. Podemos ayudarte con la emisión, revisión y control de CFDI para que tu operación diaria sea más ordenada y evitar errores frecuentes."
      },
      {
        question: "¿Cómo es el proceso de trabajo?",
        answer:
          "Iniciamos con una revisión general de tu caso, definimos alcances y después damos seguimiento periódico según las necesidades de tu negocio."
      },
      {
        question: "¿Puedo contratar solo asesoría sin llevar toda mi contabilidad con ustedes?",
        answer:
          "Sí. Si solo necesitas orientación para resolver dudas puntuales o revisar una situación específica, también podemos apoyarte."
      }
    ]
  },
  cta: {
    title: "Pon en orden tu contabilidad y opera con más tranquilidad",
    description:
      "Si necesitas apoyo con impuestos, facturación o cumplimiento fiscal, revisamos tu caso y te orientamos sobre la mejor forma de avanzar.",
    primaryCta: { label: "Solicita una asesoría", href: "#contacto" },
    secondaryCta: { label: "Hablar por WhatsApp", href: "https://wa.me/528100000000", variant: "secondary" }
  },
  contact: {
    eyebrow: "Contacto",
    title: "Cuéntanos qué necesitas y te orientamos",
    description:
      "Comparte tu situación y te responderemos para revisar cómo apoyarte en la parte contable, fiscal o administrativa de tu negocio.",
    phone: "+52 81 0000 0000",
    email: "hola@nortecontable.mx",
    whatsapp: "+52 81 0000 0000",
    address: "San Pedro Garza García, Nuevo León",
    hours: ["Lunes a viernes", "9:00 a 18:00"],
    mapLabel: "Atención remota y presencial con cita previa",
    mapUrl: "https://maps.google.com/?q=San+Pedro+Garza+Garcia+Nuevo+Leon",
    socialLinks: [
      { label: "LinkedIn", href: "#" },
      { label: "WhatsApp", href: "https://wa.me/528100000000" }
    ],
    form: {
      submitLabel: "Enviar solicitud",
      disclaimer: "Tus datos se usarán únicamente para dar seguimiento a tu solicitud.",
      fields: [
        {
          name: "name",
          label: "Nombre",
          type: "text",
          required: true,
          placeholder: "Tu nombre completo",
          autocomplete: "name"
        },
        {
          name: "business",
          label: "Empresa o actividad",
          type: "text",
          required: true,
          placeholder: "Nombre de tu negocio o giro",
          autocomplete: "organization"
        },
        {
          name: "email",
          label: "Correo electrónico",
          type: "email",
          required: true,
          placeholder: "tu@empresa.com",
          autocomplete: "email"
        },
        {
          name: "phone",
          label: "Teléfono",
          type: "tel",
          placeholder: "Tu número de contacto",
          autocomplete: "tel"
        },
        {
          name: "message",
          label: "Cuéntanos tu caso",
          type: "textarea",
          required: true,
          placeholder: "Ej. Necesito apoyo con declaraciones, facturación y organización contable"
        }
      ]
    }
  },
  footer: {
    shortDescription:
      "Despacho contable para negocios que buscan orden administrativo, cumplimiento fiscal y atención profesional sin rodeos.",
    links: [
      { label: "Servicios", href: "#servicios" },
      { label: "Nosotros", href: "#nosotros" },
      { label: "Preguntas", href: "#faq" },
      { label: "Contacto", href: "#contacto" }
    ],
    legalLinks: [
      { label: "Aviso de privacidad", href: "#" },
      { label: "Términos de servicio", href: "#" }
    ]
  }
};
