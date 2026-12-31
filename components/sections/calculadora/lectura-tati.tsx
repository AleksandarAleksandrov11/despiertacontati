"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { calculadoraIndividual } from "@/content/calculadora";
import type { Genero, Interpretacion } from "@/lib/interpretaciones";
import { fechaParam, type Fecha, type Puntos } from "@/lib/matriz";
import { cn } from "@/lib/utils";
import { ArcanoTitle } from "./lectura";

const esTitulo = (parrafo: string) => parrafo.length < 60 && !/[.:;!?]$/.test(parrafo);

function Parrafos({ parrafos }: { parrafos: string[] }) {
  return parrafos.map((parrafo, index) =>
    esTitulo(parrafo) ? (
      <h4 key={index} className="mt-7 font-serif text-[1.4rem] leading-tight text-ciruela">
        {parrafo}
      </h4>
    ) : (
      <p key={index} className="mt-4 whitespace-pre-line text-ink">
        {parrafo}
      </p>
    ),
  );
}

function Tarjeta({ posicion, numero, parrafos, error }: { posicion: Interpretacion["posicion"]; numero: number; parrafos?: string[]; error: boolean }) {
  const copy = calculadoraIndividual.lectura;
  const { label, text } = copy.posiciones[posicion];
  const [primero, ...resto] = parrafos ?? [];
  const destacada = posicion === "centro";
  return (
    <article className={cn("rounded-[1.25rem] bg-crema p-7 shadow-[0_30px_70px_-50px_rgba(63,46,58,0.5)] sm:p-9", destacada ? "lg:col-span-12" : "lg:col-span-6")}>
      <h3 className="eyebrow">{label}</h3>
      <p className="mt-2 text-sm text-ink-soft">{text}</p>
      <div className="mt-6">
        <ArcanoTitle numero={numero} size={destacada ? "lg" : "md"} />
      </div>
      <div className="mt-2 max-w-4xl" aria-busy={!parrafos && !error}>
        {error && <p className="mt-4 text-ink-soft">{copy.error}</p>}
        {!error && !primero && (
          <div aria-hidden className="mt-6 space-y-3 motion-safe:animate-pulse">
            <span className="block h-3.5 w-full rounded-full bg-ciruela/10" />
            <span className="block h-3.5 w-11/12 rounded-full bg-ciruela/10" />
            <span className="block h-3.5 w-3/4 rounded-full bg-ciruela/10" />
          </div>
        )}
        {primero && <Parrafos parrafos={[primero]} />}
        {resto.length > 0 && (
          <details className="group">
            <summary className="mt-4 inline-flex min-h-11 cursor-pointer list-none items-center gap-2 font-medium text-ciruela [&::-webkit-details-marker]:hidden">
              <span className="link-underline-static group-open:hidden">{copy.masLabel}</span>
              <span className="link-underline-static hidden group-open:inline">{copy.menosLabel}</span>
              <span className="sr-only">: {label}</span>
              <ChevronDown size={18} strokeWidth={1.25} aria-hidden className="transition-transform duration-300 group-open:rotate-180" />
            </summary>
            <Parrafos parrafos={resto} />
          </details>
        )}
      </div>
    </article>
  );
}

export function LecturaTati({ fecha, genero, puntos }: { fecha: Fecha; genero: Genero; puntos: Puntos }) {
  const [lecturas, setLecturas] = useState<Interpretacion[] | null>(null);
  const [error, setError] = useState(false);
  const query = new URLSearchParams({ fecha: fechaParam(fecha), genero }).toString();

  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/matriz/lectura?${query}`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(String(response.status));
        return response.json() as Promise<Interpretacion[]>;
      })
      .then(setLecturas)
      .catch(() => {
        if (!controller.signal.aborted) setError(true);
      });
    return () => controller.abort();
  }, [query]);

  const numeros = [
    ["centro", puntos.e],
    ["talento", puntos.b],
    ["aprendizaje", puntos.d],
  ] as const;

  return (
    <div className="grid items-start gap-5 lg:grid-cols-12">
      {numeros.map(([posicion, numero]) => (
        <Tarjeta key={posicion} posicion={posicion} numero={numero} parrafos={lecturas?.find((item) => item.posicion === posicion)?.parrafos} error={error} />
      ))}
    </div>
  );
}
