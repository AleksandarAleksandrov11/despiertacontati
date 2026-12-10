import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { calculadoraFaqs, calculadoraIndividual, calculadoraQueEs, rutasCalculadora } from "@/content/calculadora";
import { getProducto } from "@/content/tienda";
import { CalculadoraIndividual } from "@/components/sections/calculadora/calculadora-individual";
import { HeroFallback, HeroHeading } from "@/components/sections/calculadora/hero-heading";
import { FaqSection } from "@/components/sections/faq-section";
import { BrandSymbol } from "@/components/ui/brand-symbol";
import { JsonLd } from "@/components/ui/json-ld";
import { Section, SectionHeading } from "@/components/ui/section";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

const description =
  "Calcula gratis tu Matriz del Destino con tu fecha de nacimiento: mira cómo se construye, descubre tu energía personal, tu centro, tu talento y tus propósitos, y descarga tu PDF.";

export const metadata: Metadata = pageMetadata({
  title: "Calcula tu Matriz del Destino gratis | Despierta con Tati",
  description,
  path: rutasCalculadora.individual,
});

export default function MatrizIndividualPage() {
  const copy = calculadoraIndividual;
  const producto = getProducto("analisis-matriz-del-destino");
  if (!producto) notFound();
  const heading = <HeroHeading eyebrow={copy.eyebrow} title={copy.title} subtitle={copy.subtitle} />;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "La Matriz del Destino", path: "/servicios/matriz-del-destino" },
          { name: "Calculadora", path: rutasCalculadora.individual },
        ])}
      />
      <Suspense fallback={<HeroFallback heading={heading} campos={1} />}>
        <CalculadoraIndividual producto={producto} heading={heading} />
      </Suspense>

      <Section tone="salvia" labelledBy="que-es-matriz">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow={calculadoraQueEs.eyebrow} title={calculadoraQueEs.title} id="que-es-matriz" />
            {calculadoraQueEs.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-5 max-w-2xl text-lead text-ink-soft">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="flex justify-center lg:col-span-5">
            <BrandSymbol size={360} eager={false} className="h-auto w-full max-w-[20rem] animate-[spin_120s_linear_infinite] motion-reduce:animate-none" />
          </div>
        </div>
      </Section>

      <FaqSection faqs={calculadoraFaqs} />
    </>
  );
}
