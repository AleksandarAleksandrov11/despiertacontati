export type AnuncioTipo = "Grupo" | "Tienda" | "Novedad";

export type Anuncio = {
  id: string;
  type: AnuncioTipo;
  title: string;
  status: string;
  modality: string;
  text: string;
  cta:
    | { kind: "whatsapp"; label: string; message: string }
    | { kind: "enlace"; label: string; href: string };
  date?: string;
  endDate?: string;
};

export const anuncios: Anuncio[] = [
  {
    id: "grupo-meditacion-online",
    type: "Grupo",
    title: "Grupo de meditación online",
    status: "Clase gratuita el 26 de noviembre",
    modality: "Online",
    text: "Meditamos en grupo desde casa. Solo necesitas un rato y ganas de parar. Mira abajo la agenda de próximas clases.",
    cta: {
      kind: "whatsapp",
      label: "Quiero plaza",
      message: "Hola, Tati. Quiero plaza en las clases de meditación online.",
    },
  },
  {
    id: "lectura-2027",
    type: "Tienda",
    title: "Lectura 2027",
    status: "Ya disponible en la tienda",
    modality: "En vídeo o en directo",
    text: "Tu año en 27 cartas: lo que dejas atrás, lo que llega y la energía que te acompaña, con tu carta 2027 calculada con tu fecha de nacimiento.",
    cta: { kind: "enlace", label: "Ver la Lectura 2027", href: "/tienda/lectura-2027" },
  },
  {
    id: "black-friday-meditacion",
    type: "Tienda",
    title: "Los dos programas de meditación por 34,80 €",
    status: "Black Friday, del 24 al 30 de noviembre",
    modality: "17 audios en MP3 y dos cuadernos",
    text: "Vuelve a ti y Transforma tu bienestar juntos, con su cuaderno de reflexión Mi espacio interior y la guía «Beneficios de la meditación» de regalo. Por separado cuestan 17,90 € y 27,90 €.",
    cta: { kind: "enlace", label: "Ver la oferta", href: "/tienda/los-dos-programas" },
    date: "2026-11-24",
    endDate: "2026-11-30",
  },
  {
    id: "meditacion-transforma-tu-bienestar",
    type: "Tienda",
    title: "Transforma tu bienestar",
    status: "Ya disponible en la tienda",
    modality: "Doce audios en MP3 y cuaderno",
    text: "12 semanas para cultivar tu equilibrio interior: una meditación guiada cada semana y Mi espacio interior, un cuaderno de reflexión e integración. De regalo, la guía «Beneficios de la meditación y el mindfulness».",
    cta: { kind: "enlace", label: "Ver en la tienda", href: "/tienda/transforma-tu-bienestar" },
  },
];
