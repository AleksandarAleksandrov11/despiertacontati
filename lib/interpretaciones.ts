import textos from "@/content/interpretaciones.json";
import { calcularMatriz, type Fecha } from "./matriz";

export type Genero = "femenino" | "masculino";

export type Interpretacion = { posicion: "centro" | "talento" | "aprendizaje"; numero: number; parrafos: string[] };

type Texto = string | Record<Genero, string>;

const biblioteca: Record<Interpretacion["posicion"], Record<string, Texto>> = textos;

export function leerGenero(value: string | null | undefined): Genero {
  return value === "masculino" ? "masculino" : "femenino";
}

export function leerMatriz(fecha: Fecha, genero: Genero): Interpretacion[] {
  const { e, b, d } = calcularMatriz(fecha).puntos;
  const leer = (posicion: Interpretacion["posicion"], numero: number): Interpretacion => {
    const texto = biblioteca[posicion][String(numero)] ?? "";
    return { posicion, numero, parrafos: (typeof texto === "string" ? texto : texto[genero]).split("\n\n").filter(Boolean) };
  };
  return [leer("centro", e), leer("talento", b), leer("aprendizaje", d)];
}
