import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { matrizPage } from "@/content/servicios";
import { getProducto } from "@/content/tienda";
import { faqs } from "@/content/faqs";
import { PageHeader } from "@/components/sections/page-header";
import { CalculadoraPromo } from "@/components/sections/calculadora/calculadora-promo";
import { ProductCard } from "@/components/sections/tienda/product-card";
import { FaqSection } from "@/components/sections/faq-section";
import { CtaBlock } from "@/components/sections/cta-block";
import { Button } from "@/components/ui/button";
import { JsonLd } from "@/components/ui/json-ld";
import { Section, SectionHeading } from "@/components/ui/section";
import { breadcrumbJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { cn } from "@/lib/utils";

const description =
  "La Matriz del Destino: conócete mejor y descubre quién eres a partir de tu fecha de nacimiento. Calculadora gratuita y análisis en directo de 50 minutos, por Zoom, con vídeo.";

export const metadata: Metadata = pageMetadata({
  title: "La Matriz del Destino: análisis online | Despierta con Tati",
  description,
  path: "/servicios/matriz-del-destino",
});

const beneficioTones = ["bg-rosa-polvo", "bg-lavanda", "bg-salvia"];

export default function MatrizDelDestinoPage() {
  const page = matrizPage;
  const analisis = getProducto("analisis-matriz-del-destino");
  if (!analisis) notFound();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Servicios", path: "/servicios" },
            { name: "La Matriz del Destino", path: "/servicios/matriz-del-destino" },
          ]),
          serviceJsonLd({
            name: "Análisis de la Matriz del Destino online",
            description,
            path: "/servicios/matriz-del-destino",
            serviceType: "Matriz del Destino",
            offers: ["Análisis de la Matriz del Destino"],
          }),
        ]}
      />
      <PageHeader eyebrow={page.eyebrow} title={page.title} subtitle={page.subtitle} image={page.image} tone="lavanda" blobs="c">
        <Button href="#analisis" magnetic>
          {page.shopCta}
        </Button>
      </PageHeader>

      <Section tone="crema" labelledBy="que-son">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-5">
            <h2 id="que-son" className="text-h2">
              {page.queSon.title}
            </h2>
            <p className="mt-6 text-lead text-ink-soft">{page.queSon.text}</p>
          </div>
          <ul className="grid gap-4 lg:col-span-7">
            {page.queSon.beneficios.map((item, index) => (
              <li key={item.title} className={cn("rounded-[1.25rem] p-7", beneficioTones[index])}>
                <h3 className="font-serif text-[1.6rem] leading-tight">{item.title}</h3>
                <p className="mt-2 text-ink-soft">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="rosa" id="analisis" labelledBy="analisis-title" className="scroll-mt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow={page.analisis.eyebrow} title={page.analisis.title} text={page.analisis.text} id="analisis-title" />
            <p className="eyebrow mt-10">{page.analisis.posiciones}</p>
            <p className="mt-3 max-w-xl text-ink-soft">{analisis.incluye.map((item) => item.titulo).join(" · ")}</p>
          </div>
          <div className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
            <ProductCard producto={analisis} />
          </div>
        </div>
      </Section>

      <CalculadoraPromo tone="light" id="calcula-tu-matriz" />

      <FaqSection faqs={faqs.autoconocimiento} />
      <CtaBlock
        title={page.cta.title}
        text={page.cta.text}
        whatsappMessage={page.ctaWhatsapp}
        primary={{ label: page.shopCta, href: "#analisis" }}
      />
    </>
  );
}
