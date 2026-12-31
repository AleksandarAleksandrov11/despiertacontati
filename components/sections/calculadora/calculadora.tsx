"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import { calculadoraForm } from "@/content/calculadora";
import type { Producto } from "@/content/tienda";
import { CalculadoraIndividual } from "./calculadora-individual";
import { CalculadoraRelacion } from "./calculadora-relacion";
import { Segmentado } from "./segmentado";

export function Calculadora({ producto, heading }: { producto: Producto; heading: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const tipo = useSearchParams().get("tipo") === "relacion" ? "relacion" : "individual";
  const selector = (
    <Segmentado
      name="tipo-matriz"
      legend={calculadoraForm.tipo}
      options={calculadoraForm.tipos}
      value={tipo}
      onChange={(value) => router.replace(value === "relacion" ? `${pathname}?tipo=relacion` : pathname, { scroll: false })}
      className="mb-8"
    />
  );

  return tipo === "relacion" ? (
    <CalculadoraRelacion heading={heading} selector={selector} />
  ) : (
    <CalculadoraIndividual producto={producto} heading={heading} selector={selector} />
  );
}
