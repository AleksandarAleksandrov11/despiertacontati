import type { Matriz } from "@/lib/matriz";
import type { Faq } from "./faqs";

export const rutasCalculadora = {
  individual: "/calculadora/matriz-del-destino",
};

export const meses = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

export const calculadoraQueEs = {
  eyebrow: "Qué es",
  title: "Un mapa de quién eres.",
  paragraphs: [
    "La Matriz del Destino es una herramienta de autoconocimiento que traduce tu fecha de nacimiento en las 22 energías de los arcanos mayores, colocadas sobre un octograma.",
    "Cada posición habla de un área de tu vida: cómo eres, tus talentos, tu bagaje kármico, tu relación con lo material, tu linaje y tus propósitos.",
  ],
};

export const calculadoraForm = {
  tipo: "Qué matriz quieres ver",
  tipos: [
    { value: "individual" as const, label: "Mi matriz" },
    { value: "relacion" as const, label: "Relaciones" },
  ],
  genero: "Género",
  generos: [
    { value: "femenino" as const, label: "Femenino" },
    { value: "masculino" as const, label: "Masculino" },
  ],
  dia: "Día",
  mes: "Mes",
  anio: "Año",
  nombre: "Nombre",
  opcional: "opcional",
  nombreHint: "Solo para personalizar tu PDF.",
  error: "Revisa la fecha: no parece una fecha válida.",
  privacidad: "Tu fecha no se guarda en ninguna base de datos. Solo se usa para calcular tu matriz.",
};

export const calculadoraIndividual = {
  eyebrow: "Calculadora gratuita",
  title: "Calcula tu Matriz del Destino.",
  subtitle: "Descubre las energías de tu fecha de nacimiento, o las que creas junto a otra persona.",
  formTitle: "Tu fecha de nacimiento",
  submit: "Calcular mi matriz",
  recalcular: "Calcular otra fecha",
  pasos: [
    "Leyendo tu fecha de nacimiento",
    "Tu día",
    "Tu mes",
    "Tu año",
    "Tu lección del alma",
    "Encontrando tu centro",
    "Trazando tu linaje",
    "Uniendo tus energías",
    "Tus energías de cada edad",
    "Tu matriz está lista",
  ],
  skip: "Ver mi matriz ya",
  etiquetas: ["Día", "Mes", "Año"] as [string, string, string],
  verLectura: "Ver mi lectura",
  stageLabel: (fecha: string) => `Tu Matriz del Destino, ${fecha}`,
  stageTitle: (nombre: string) => (nombre ? `La matriz de ${nombre}` : "Tu matriz"),
  resultadosEyebrow: "Tu lectura gratuita",
  resultadosTitle: "Esto es lo que dice tu matriz.",
  posiciones: {
    centro: {
      label: "Tu centro",
      text: "La energía que está en el corazón de tu matriz. Tu zona de confort y el lugar al que siempre vuelves.",
    },
    energia: {
      label: "Tu energía personal",
      text: "Tu día de nacimiento. Cómo eres y cómo te muestras al mundo.",
    },
    talento: {
      label: "Tu talento",
      text: "Tu mes de nacimiento. El don con el que llegas a esta vida.",
    },
  },
  repetida: "Esta energía coincide con tu centro: está muy presente en tu vida y se expresa con fuerza.",
  lectura: {
    posiciones: {
      centro: { label: "Tu esencia central", text: "La energía que está en el corazón de tu matriz y a la que siempre vuelves." },
      talento: { label: "Tu talento divino", text: "Los dones que traes contigo y que surgen de forma natural." },
      aprendizaje: { label: "Tu aprendizaje personal", text: "Lo que vienes a transformar para elegir con más conciencia." },
    },
    masLabel: "Seguir leyendo",
    menosLabel: "Leer menos",
    error: "No he podido cargar este texto. Vuelve a calcular tu matriz en un momento.",
  },
  claves: {
    eyebrow: "Tus claves",
    title: "Las llaves de tu matriz.",
    text: "Las energías que más hablan de ti y dónde se expresan en tu vida.",
    items: ({ puntos: p }: Matriz) => [
      { eyebrow: "Llave 1", label: "La imagen que proyectas", text: "Cómo te muestras al mundo y cómo te ven los demás.", numeros: [p.a] },
      { eyebrow: "Llave 2", label: "Tu talento divino", text: "El don con el que llegas a esta vida.", numeros: [p.b] },
      { eyebrow: "Llave 3", label: "Karma material", text: "Tu relación con los recursos materiales.", numeros: [p.c] },
      { eyebrow: "Llave 4", label: "Bagaje kármico", text: "Tu relación contigo y lo que vienes a aprender.", numeros: [p.d] },
      { eyebrow: "Llave 5", label: "Esencia central", text: "Tu identidad, tu equilibrio y tus recursos personales.", numeros: [p.e] },
      { eyebrow: "Canal", label: "Dinero", text: "Tu relación con los recursos y las decisiones económicas.", numeros: [p.dinero] },
      { eyebrow: "Canal", label: "Amor", text: "Tus vínculos y tu forma de vivir los afectos.", numeros: [p.amor] },
      { eyebrow: "Canal", label: "Equilibrio", text: "El punto donde se encuentran el amor y el dinero.", numeros: [p.x] },
      { eyebrow: "Talentos", label: "Tus talentos naturales", text: "La línea de tu mes de nacimiento, de fuera hacia dentro.", numeros: [p.b, p.b2, p.b1] },
      { eyebrow: "Bagaje kármico", label: "Lo que vienes a resolver", text: "La parte baja de tu matriz, de dentro hacia fuera.", numeros: [p.d1, p.d2, p.d] },
    ],
  },
  propositos: {
    eyebrow: "Tus propósitos",
    title: "Lo que has venido a vivir.",
    text: "Tu matriz guarda cuatro propósitos que se activan en distintas etapas de la vida.",
    personal: { label: "Propósito personal", etapa: "De los 20 a los 40 años", partes: ["Cielo", "Tierra"] },
    social: { label: "Propósito social", etapa: "De los 40 a los 60 años", partes: ["Línea masculina", "Línea femenina"] },
    espiritual: { label: "Propósito espiritual", etapa: "Activo toda la vida", partes: ["Personal", "Social"] },
    planetario: { label: "Propósito planetario", etapa: "Tu huella en el mundo", partes: ["Social", "Espiritual"] },
  },
  linaje: {
    eyebrow: "Tu linaje",
    title: "Lo que heredas de tu familia.",
    text: "Las diagonales de tu matriz son las líneas de tu linaje. Guardan los programas que recibes de la familia de tu padre y de la de tu madre.",
    paterna: { label: "Línea paterna", partes: ["Esquina superior", "Esquina inferior"] },
    materna: { label: "Línea materna", partes: ["Esquina superior", "Esquina inferior"] },
    centro: { label: "La energía de tu linaje", text: "La suma de las cuatro esquinas de tu matriz. Es la energía con la que se calculan tus líneas de linaje." },
    union: { label: "Tu centro y tu linaje", text: "Tu centro unido a la energía de tu linaje." },
  },
  bloqueadas: {
    eyebrow: "Lo que guarda tu matriz",
    title: "Hay mucho más en tu matriz.",
    text: "Estas energías también forman parte de ti. En tu análisis te cuento cómo se viven en equilibrio y qué hacer cuando se desequilibran.",
    amor: {
      label: "Tu forma de amar",
      text: "Cómo vives los vínculos y qué necesitas para abrirte.",
    },
    material: {
      label: "Tu relación con el mundo material",
      text: "Cómo se abre tu abundancia y qué la frena.",
    },
    linaje: {
      label: "Lo que heredas de tu familia",
      text: "Los programas que recibes de la familia de tu padre y de la de tu madre, y cómo sanarlos.",
    },
    lock: "En tu análisis",
  },
  leyenda: {
    energia: "Tu energía personal",
    talento: "Talento",
    material: "Dificultades en el mundo material",
    karma: "Bagaje kármico",
    poder: "Tu poder personal",
  },
  pdf: { short: "Descargar PDF" },
  descubrelo: "Descúbrelo. Pide tu análisis",
  completa: {
    eyebrow: "Tu análisis",
    title: "Esto es solo el principio.",
    text: "En tu análisis interpreto tu matriz contigo, en directo, para que te conozcas mejor y descubras quién eres.",
    claves: ["Cómo te ven los demás", "Tu talento", "Dificultades materiales", "Dificultades a nivel interno", "Tu esencia", "Trabajo idóneo", "Pareja ideal"],
    formato: "Lo vemos en una sesión en directo de 50 minutos, por Zoom. Te envío el vídeo de la sesión.",
    info: "Prefiero preguntar antes",
  },
};

export type Contexto = "amor" | "amistad" | "trabajo";

export const contextosRelacion: { value: Contexto; label: string }[] = [
  { value: "amor", label: "Amor" },
  { value: "amistad", label: "Amistad" },
  { value: "trabajo", label: "Trabajo" },
];

export function leerContexto(value: string | null | undefined): Contexto {
  return contextosRelacion.find((item) => item.value === value)?.value ?? "amor";
}

export const calculadoraRelacion = {
  personas: ["Primera persona", "Segunda persona"],
  vinculo: "Qué relación tenéis",
  submit: "Calcular nuestra matriz",
  recalcular: "Calcular otras fechas",
  privacidad: "Las fechas no se guardan en ninguna base de datos. Solo se usan para calcular vuestra matriz.",
  pasos: [
    "Leyendo vuestras fechas",
    "Uniendo vuestros días",
    "Uniendo vuestros meses",
    "Uniendo vuestros años",
    "Vuestra lección en común",
    "Encontrando vuestro centro",
    "Trazando vuestro linaje",
    "Uniendo vuestras energías",
    "Vuestra matriz está lista",
  ],
  skip: "Ver nuestra matriz ya",
  etiquetas: ["Días", "Meses", "Años"] as [string, string, string],
  verClaves: "Ver nuestras claves",
  stageLabel: (fechas: string) => `Matriz del Destino de vuestra relación, ${fechas}`,
  stageTitle: (nombres: string) => (nombres ? `La matriz de ${nombres}` : "Vuestra matriz"),
  claves: {
    eyebrow: { amor: "Vuestra relación de amor", amistad: "Vuestra amistad", trabajo: "Vuestra relación de trabajo" } satisfies Record<Contexto, string>,
    title: "Las claves de vuestra relación.",
    text: "Las energías que se crean entre las dos personas y dónde se expresan en el vínculo.",
    items: ({ puntos: p, propositos }: Matriz) => [
      { label: "Energía de la relación", text: "La dinámica central del vínculo.", numeros: [p.e] },
      { label: "Propósito de la relación", text: "Lo que construís hacia dentro.", numeros: [propositos.personal] },
      { label: "Propósito social", text: "Cómo se proyecta la relación hacia el entorno.", numeros: [propositos.social] },
      { label: "Propósito espiritual", text: "El aprendizaje que compartís.", numeros: [propositos.espiritual] },
      { label: "Canal del amor", text: "Los afectos dentro de la relación.", numeros: [p.amor] },
      { label: "Canal del dinero", text: "Los recursos y las decisiones compartidas.", numeros: [p.dinero] },
      { label: "Equilibrio de la relación", text: "El punto de encuentro entre el amor y lo material.", numeros: [p.x] },
      { label: "Bagaje kármico", text: "Lo que habéis venido a aprender en común.", numeros: [p.d] },
      { label: "Punto de integración", text: "Cómo integráis lo aprendido.", numeros: [p.d2] },
      { label: "Karma afectivo", text: "Los patrones afectivos que se repiten en el vínculo.", numeros: [p.d1] },
    ],
  },
  info: "Pregúntame por vuestra matriz",
};

export function infoRelacionMessage(fechas: string, nombres: string, contexto: Contexto) {
  return `Hola Tati, he calculado la matriz de una relación de ${contexto}${nombres ? ` entre ${nombres}` : ""} (${fechas}) y me gustaría más información.`;
}

export function detalleIndividual(fecha: string, nombre: string) {
  return nombre ? `Me llamo ${nombre} y nací el ${fecha}.` : `Nací el ${fecha}.`;
}

export function infoIndividualMessage(fecha: string, nombre: string) {
  return `Hola Tati, ${nombre ? `me llamo ${nombre}, ` : ""}nací el ${fecha} y me gustaría más información sobre el análisis de mi Matriz del Destino.`;
}

export const calculadoraFaqs: Faq[] = [
  {
    question: "¿Es gratis?",
    answer: "Sí. Calcular tu matriz y descargar el PDF con tu lectura básica no cuesta nada.",
  },
  {
    question: "¿Se guarda mi fecha de nacimiento?",
    answer: "No. Solo se usa en el momento para calcular tu matriz y preparar tu PDF. No se guarda en ninguna base de datos.",
  },
  {
    question: "¿Puedo calcular la matriz de una relación?",
    answer:
      "Sí. Elige «Relaciones» en la calculadora y escribe las dos fechas de nacimiento. Puedes hacerlo para una relación de amor, de amistad o de trabajo.",
  },
  {
    question: "¿En qué se diferencia del análisis?",
    answer:
      "La calculadora te muestra las energías principales de tu matriz con una lectura general. En el análisis interpreto tu matriz de forma personal, en una sesión en directo de 50 minutos, por Zoom, que te envío grabada.",
  },
  {
    question: "¿La Matriz del Destino es tarot?",
    answer:
      "No. Usa la energía de los 22 arcanos mayores, pero no es una tirada de cartas: se calcula con tu fecha de nacimiento y cada posición habla de un área de tu vida.",
  },
  {
    question: "¿Necesito mi hora de nacimiento?",
    answer: "No. Solo el día, el mes y el año.",
  },
];

export const calculadoraPromo = {
  eyebrow: "Calculadora gratuita",
  title: "Descubre tu Matriz del Destino.",
  text: "Escribe tu fecha de nacimiento, mira cómo se construye tu matriz y descárgate gratis tu lectura en PDF.",
  individual: "Calcular mi matriz",
};

export const calculadoraPdf = {
  gratuita: "Lectura gratuita",
  tituloIndividual: "Tu Matriz del Destino",
  nacimiento: "Fecha de nacimiento",
  matrizTitle: "Tu matriz",
  matrizText:
    "La Matriz del Destino traduce una fecha de nacimiento en las 22 energías de los arcanos mayores, colocadas sobre un octograma. Cada número es un arcano y cada posición habla de un área de la vida.",
  arcano: "Arcano",
  leyenda: "Las posiciones clave",
  bloqueadoTitle: "Lo que todavía no te he contado",
  contacto: "Escríbeme",
  web: "Web",
  whatsapp: "WhatsApp",
  instagram: "Instagram",
  ctaTitle: "Esto es solo el principio.",
  ctaBuy: "Quiero mi análisis",
  ctaInfo: "Pedir información por WhatsApp",
  ctaQr: "O escanea este código y escríbeme por WhatsApp.",
  precio: "Precio",
  precioConsulta: "Precio a consultar",
  sobreTitle: "Soy Tati.",
  sobre: [
    "Hace más de 20 años abrí mi primer centro de terapias naturales y desde entonces acompaño a personas en su camino con Reiki, meditación, tarot y herramientas de autoconocimiento como la Matriz del Destino.",
    "Para mí, despertar es recordar quién eres, recuperar tu poder de elegir y crear tu nueva vida. Mi forma de acompañar es práctica y directa: que entiendas lo que te pasa y sepas qué hacer con ello.",
  ],
  aviso:
    "Esta lectura es una herramienta de autoconocimiento y bienestar. No sustituye la atención médica ni psicológica ni el asesoramiento profesional.",
};
