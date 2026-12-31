import textos from "@/content/interpretaciones.json";
import { calcularMatriz, type Fecha } from "./matriz";

export type Genero = "femenino" | "masculino";

export type Interpretacion = { posicion: "centro" | "talento" | "aprendizaje"; numero: number; parrafos: string[] };

type Texto = string | Record<Genero, string>;

type Biblioteca = Record<Interpretacion["posicion"], Record<string, Texto>>;

const biblioteca: Biblioteca = textos;

const HORA = 3600;
const PAUSA_TRAS_FALLO = 5 * 60 * 1000;
const ESPERA_MAXIMA = 3000;

let reintentarDesde = 0;

const esTexto = (value: unknown): value is string => typeof value === "string" && value.trim() !== "";

function validar(value: unknown): Texto | null {
  if (esTexto(value)) return value;
  if (typeof value !== "object" || value === null) return null;
  const { femenino, masculino } = value as Partial<Record<Genero, unknown>>;
  return esTexto(femenino) && esTexto(masculino) ? { femenino, masculino } : null;
}

async function leerPanel(): Promise<Partial<Record<string, Record<string, unknown>>> | null> {
  const url = process.env.PANEL_MATRIZ_URL;
  const clave = process.env.PANEL_MATRIZ_CLAVE;
  if (!url || !clave || Date.now() < reintentarDesde) return null;
  try {
    const response = await fetch(url, {
      headers: { "X-Clave-Panel": clave, Accept: "application/json" },
      signal: AbortSignal.timeout(ESPERA_MAXIMA),
      next: { revalidate: HORA },
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return await response.json();
  } catch {
    reintentarDesde = Date.now() + PAUSA_TRAS_FALLO;
    return null;
  }
}

export function leerGenero(value: string | null | undefined): Genero {
  return value === "masculino" ? "masculino" : "femenino";
}

export async function leerMatriz(fecha: Fecha, genero: Genero): Promise<{ origen: "panel" | "copia"; lecturas: Interpretacion[] }> {
  const panel = await leerPanel();
  const { e, b, d } = calcularMatriz(fecha).puntos;
  const leer = (posicion: Interpretacion["posicion"], numero: number): Interpretacion => {
    const texto = validar(panel?.[posicion]?.[numero]) ?? biblioteca[posicion][numero] ?? "";
    const parrafos = (typeof texto === "string" ? texto : texto[genero]).split(/\r?\n\s*\n/).map((parrafo) => parrafo.trim());
    return { posicion, numero, parrafos: parrafos.filter(Boolean) };
  };
  return { origen: panel ? "panel" : "copia", lecturas: [leer("centro", e), leer("talento", b), leer("aprendizaje", d)] };
}
