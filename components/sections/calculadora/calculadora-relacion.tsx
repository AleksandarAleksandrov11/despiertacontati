"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { track } from "@vercel/analytics";
import { arcano } from "@/content/arcanos";
import { calculadoraForm, calculadoraRelacion, contextosRelacion, infoRelacionMessage, leerContexto, type Contexto } from "@/content/calculadora";
import { useLenis } from "@/components/layout/smooth-scroll";
import { Button } from "@/components/ui/button";
import { WhatsappIcon } from "@/components/ui/icons";
import { TrackedAnchor } from "@/components/ui/tracked";
import { calcularRelacion, fechaParam, fechaTexto, fechaValida, limpiarNombre, parsearFecha } from "@/lib/matriz";
import { whatsappHref } from "@/lib/utils";
import { aFecha, desdeFecha, FechaCampos, type FechaForm } from "./fecha-campos";
import { CalculadoraHero, ResultadosSection } from "./layout";
import { Claves } from "./lectura";
import { MatrizEscena } from "./matriz-escena";
import { Segmentado } from "./segmentado";

export function CalculadoraRelacion({ heading, selector }: { heading: ReactNode; selector: ReactNode }) {
  const copy = calculadoraRelacion;
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const fecha1 = parsearFecha(params.get("fecha1"));
  const fecha2 = parsearFecha(params.get("fecha2"));
  const nombre1 = limpiarNombre(params.get("nombre1"));
  const nombre2 = limpiarNombre(params.get("nombre2"));
  const contexto = leerContexto(params.get("vinculo"));
  const [forms, setForms] = useState<[FechaForm, FechaForm]>(() => [desdeFecha(fecha1, nombre1), desdeFecha(fecha2, nombre2)]);
  const [vinculo, setVinculo] = useState<Contexto>(contexto);
  const [invalid, setInvalid] = useState<[boolean, boolean]>([false, false]);
  const [run, setRun] = useState(0);
  const stage = useRef<HTMLElement>(null);
  const scrollPending = useRef(Boolean(fecha1 && fecha2));

  const matriz = fecha1 && fecha2 ? calcularRelacion(fecha1, fecha2) : null;
  const key = fecha1 && fecha2 ? `${fechaParam(fecha1)}-${fechaParam(fecha2)}-${nombre1}-${nombre2}-${run}` : "";

  useEffect(() => {
    if (!key || !scrollPending.current || !stage.current) return;
    scrollPending.current = false;
    if (lenis) lenis.scrollTo(stage.current, { offset: -72 });
    else stage.current.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [key, lenis]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const [primera, segunda] = [aFecha(forms[0]), aFecha(forms[1])];
    const errores: [boolean, boolean] = [!fechaValida(primera), !fechaValida(segunda)];
    setInvalid(errores);
    if (errores[0] || errores[1]) return;
    const query = new URLSearchParams({ tipo: "relacion", fecha1: fechaParam(primera), fecha2: fechaParam(segunda), vinculo });
    const limpios = [limpiarNombre(forms[0].nombre), limpiarNombre(forms[1].nombre)];
    if (limpios[0]) query.set("nombre1", limpios[0]);
    if (limpios[1]) query.set("nombre2", limpios[1]);
    track("calcular_matriz", { tipo: "relacion", vinculo });
    scrollPending.current = true;
    setRun((value) => value + 1);
    router.replace(`${pathname}?${query.toString()}`, { scroll: false });
  }

  const fechas = fecha1 && fecha2 ? `${fechaTexto(fecha1)} y ${fechaTexto(fecha2)}` : "";
  const nombres = nombre1 && nombre2 ? `${nombre1} y ${nombre2}` : "";

  return (
    <>
      <CalculadoraHero heading={heading}>
        <form onSubmit={onSubmit} noValidate className="rounded-[1.25rem] bg-crema/90 p-6 shadow-[0_30px_70px_-45px_rgba(63,46,58,0.45)] backdrop-blur sm:p-9">
          {selector}
          <div className="grid gap-6">
            {([0, 1] as const).map((index) => (
              <div key={index}>
                <FechaCampos
                  idPrefix={`relacion-${index + 1}`}
                  value={forms[index]}
                  onChange={(value) => setForms((current) => (index === 0 ? [value, current[1]] : [current[0], value]))}
                  invalid={invalid[index]}
                  legend={copy.personas[index]}
                  nombreHint=""
                />
                <p aria-live="polite" className="mt-2 min-h-5 text-sm text-rosa-deep">
                  {invalid[index] ? calculadoraForm.error : ""}
                </p>
              </div>
            ))}
          </div>
          <Segmentado name="vinculo" legend={copy.vinculo} options={contextosRelacion} value={vinculo} onChange={setVinculo} className="mt-1" />
          <Button type="submit" className="mt-7 w-full">
            {matriz ? copy.recalcular : copy.submit}
          </Button>
          <p className="mt-4 text-center text-sm text-ink-soft">{copy.privacidad}</p>
        </form>
      </CalculadoraHero>

      {matriz && fecha1 && fecha2 && (
        <div key={key}>
          <section ref={stage} id="vuestra-matriz" aria-label={copy.stageLabel(fechas)} className="relative overflow-hidden bg-ciruela py-16 text-crema sm:py-24">
            <div aria-hidden className="blob -left-40 top-10 size-[30rem] bg-rosa/30" />
            <div aria-hidden className="blob -right-40 bottom-0 size-[28rem] bg-malva/35" />
            <div className="container-page relative">
              <MatrizEscena
                puntos={matriz.puntos}
                etiquetas={copy.etiquetas}
                pasos={copy.pasos}
                valores={[
                  null,
                  `${fecha1.dia} + ${fecha2.dia} = ${matriz.puntos.a}`,
                  `${fecha1.mes} + ${fecha2.mes} = ${matriz.puntos.b}`,
                  `${fecha1.anio} + ${fecha2.anio} = ${matriz.puntos.c}`,
                  String(matriz.puntos.d),
                  `${matriz.puntos.e} · ${arcano(matriz.puntos.e)?.nombre ?? ""}`,
                  null,
                  null,
                  null,
                ]}
                skip={copy.skip}
                label={copy.stageLabel(fechas)}
                title={copy.stageTitle(nombres)}
                subtitle={fechas}
                resultsId="claves"
                resultsLabel={copy.verClaves}
                destacados={["e", "d", "dinero"]}
                variante="pareja"
              />
            </div>
          </section>

          <ResultadosSection id="claves" eyebrow={copy.claves.eyebrow[contexto]} title={copy.claves.title} text={copy.claves.text} tone="lavanda">
            <Claves items={copy.claves.items(matriz)} className="xl:grid-cols-5" />
            <div className="mt-10">
              <TrackedAnchor
                href={whatsappHref(infoRelacionMessage(fechas, nombres, contexto))}
                target="_blank"
                rel="noopener noreferrer"
                event="click_info_whatsapp"
                data={{ producto: "matriz-de-relaciones", origen: "calculadora" }}
                className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-ciruela px-7 py-3 text-center text-[0.95rem] font-medium text-crema transition-colors duration-500 hover:bg-malva-deep"
              >
                <WhatsappIcon size={18} />
                {copy.info}
              </TrackedAnchor>
            </div>
          </ResultadosSection>
        </div>
      )}
    </>
  );
}
