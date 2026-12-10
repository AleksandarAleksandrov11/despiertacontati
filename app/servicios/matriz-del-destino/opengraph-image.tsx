import { ogContentType, ogSize, renderOg } from "@/lib/og";

export const alt = "La Matriz del Destino. Conócete mejor a partir de tu fecha de nacimiento, con análisis en directo y vídeo.";
export const size = ogSize;
export const contentType = ogContentType;

export default function Image() {
  return renderOg({
    eyebrow: "Conócete mejor",
    title: "La Matriz del Destino",
    subtitle: "Análisis en directo, por Zoom, a partir de tu fecha de nacimiento.",
  });
}
