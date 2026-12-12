/**
 * ÚNICO archivo de datos editables de Jujuy Dental.
 * Cambiá acá teléfonos, horarios, textos, fotos y video: los componentes solo leen este archivo.
 * Todo lo marcado como "EJEMPLO" es inventado y hay que reemplazarlo por datos reales.
 */

export type ServiceItem = { title: string; description: string; icon: "Sparkles" | "Smile" | "Gem" | "ShieldCheck" | "Stethoscope" };
export type BeforeAfterCase = { id: string; label: string; before: string; after: string; alt: string };

export const clinicData = {
  name: "Jujuy Dental",
  siteUrl: "https://jujuydental.com.ar", // EJEMPLO: poné tu dominio real

  contact: {
    // Solo números, con código de país: 54 (Argentina) + 9 + código de área + número. EJEMPLO.
    whatsapp: "5493518970200",
    whatsappDisplay: "+54 9 351 897-0200",
    phone: "+543518970200",
    phoneDisplay: "(0351) 897-0200",
    whatsappMessage: "Hola Jujuy Dental, quisiera pedir un turno YA.",
    address: "ALVEAR 123, San Salvador de Jujuy, Jujuy", // EJEMPLO
    instagramHandle: "@jujuydental",
    instagramUrl: "https://www.instagram.com/jujuydental",
  },

  schedule: [
    { days: "Lunes a viernes", hours: "8:30 a 12:30 y 16:00 a 20:00" },
    { days: "Sábados", hours: "9:00 a 13:00" },
    { days: "Domingos y feriados", hours: "Cerrado" },
  ],

  media: {
    logo: "/media/brand/logo-mark.png",
    logoFull: "/media/brand/logo.png",
    hero: {
      video: "/media/hero/hero.mp4",
      poster: "/media/hero/poster.jpg",
    },
    clinic: {
      team: "/media/clinic/consultorio.jpg",
      office: "/media/clinic/consultorio.jpg",
    },
    beforeAfter: [
      {
        id: "limpieza-estetica",
        label: "Limpieza y estética",
        before: "/media/before-after/caso-1-antes.jpg",
        after: "/media/before-after/caso-1-despues.jpg",
        alt: "Comparación antes y después de limpieza dental profesional y estética",
      },
    ] as BeforeAfterCase[],
  },

  copy: {
    nav: [
      { label: "Servicios", href: "#servicios" },
      { label: "Antes y después", href: "#resultados" },
      { label: "Nosotros", href: "#nosotros" },
      { label: "Contacto", href: "#contacto" },
    ],
    ctaLabel: "Pedir turno",
    hero: {
      badge: "San Salvador de Jujuy · Salud & Estética",
      title: "Cuidamos tu sonrisa con calma y cercanía",
      subtitle: "Odontología integral en San Salvador de Jujuy. Te explicamos cada paso, sin apuro y sin sorpresas.",
      primaryCta: "Pedir turno por WhatsApp",
      secondaryCta: "Ver servicios",
      highlights: [
        "Turnos en el día por WhatsApp",
        "Estética y salud bucal integral",
        "Atención cálida y sin apuros",
      ],
    },
    results: {
      title: "Resultados que se ven",
      subtitle: "Deslizá la barra para comparar el antes y el después de un caso real.",
      note: "Fotografías clínicas ilustrativas de tratamiento real. Cada resultado se evalúa según cada paciente.",
      before: "Antes",
      after: "Después",
    },
    services: { title: "Qué podemos hacer por vos", subtitle: "Tratamientos claros, explicados en palabras simples." },
    about: {
      title: "Una consulta tranquila, de principio a fin",
      text: "Sabemos que ir al dentista no siempre es fácil. Por eso dedicamos tiempo a escucharte, explicarte tu plan de tratamiento y avanzar a tu ritmo.",
      points: [
        { icon: "HeartHandshake", title: "Trato cercano", text: "Te escuchamos y respetamos tus tiempos." },
        { icon: "ShieldCheck", title: "Respaldo profesional", text: "Profesionales matriculados y materiales certificados." },
        { icon: "Clock", title: "Turnos puntuales", text: "Valoramos tu tiempo, por eso cuidamos los horarios." },
      ] as { icon: "HeartHandshake" | "ShieldCheck" | "Clock"; title: string; text: string }[],
    },
    testimonials: {
      title: "Lo que cuentan nuestros pacientes",
      note: "Testimonios de ejemplo. Reemplazalos por opiniones reales con permiso de cada paciente.",
    },
    faq: { title: "Preguntas frecuentes" },
    contact: { title: "Visitanos o escribinos", subtitle: "Respondemos por WhatsApp en el día." },
    footerNote: "Sitio de ejemplo. Los datos de contacto son ilustrativos.",
  },

  services: [
    { title: "Estética dental", description: "Blanqueamiento, carillas y diseño de sonrisa para que te sientas cómodo/a al sonreír.", icon: "Sparkles" },
    { title: "Ortodoncia", description: "Brackets y alineadores para corregir la posición de tus dientes, en adultos y adolescentes.", icon: "Smile" },
    { title: "Implantes", description: "Reemplazo de piezas faltantes con un resultado firme, natural y duradero.", icon: "Gem" },
    { title: "Prevención y limpieza", description: "Controles y limpiezas periódicas para evitar problemas antes de que aparezcan.", icon: "ShieldCheck" },
    { title: "Atención general", description: "Caries, arreglos, endodoncias y urgencias. Resolvemos tu consulta del día a día.", icon: "Stethoscope" },
  ] as ServiceItem[],

  // EJEMPLO: no son opiniones reales
  testimonials: [
    { name: "Paciente de ejemplo", treatment: "Blanqueamiento", text: "Me explicaron todo antes de empezar y me sentí tranquila en cada visita." },
    { name: "Paciente de ejemplo", treatment: "Ortodoncia", text: "Atención amable y turnos a horario. Muy conforme con el seguimiento." },
    { name: "Paciente de ejemplo", treatment: "Atención general", text: "Fui por una urgencia y me atendieron enseguida, con mucha paciencia." },
  ],

  faqs: [
    { q: "¿Cómo pido un turno?", a: "Escribinos por WhatsApp con el botón de esta página. Te confirmamos día y horario en el día." },
    { q: "¿Qué medios de pago aceptan?", a: "Efectivo, transferencia y tarjetas. Consultanos por planes de pago en tratamientos largos." },
    { q: "¿Cómo es la primera visita?", a: "Revisamos tu boca, charlamos sobre lo que te preocupa y te proponemos un plan claro, con costos, antes de empezar." },
    { q: "¿Trabajan con obras sociales?", a: "Consultanos por WhatsApp cuáles aceptamos. Te respondemos al instante." },
    { q: "¿Atienden urgencias?", a: "Sí. Escribinos por WhatsApp contando qué te pasa y te damos el primer turno disponible." },
  ],
};

export type ClinicData = typeof clinicData;
