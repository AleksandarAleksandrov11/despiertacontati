import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check } from "lucide-react";
import { categorias, fichaProducto, getProducto, productos, tiendaPage, vigente, type Producto } from "@/content/tienda";
import { BuyBox } from "@/components/sections/tienda/buy-box";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/sections/tienda/product-card";
import { Blobs, Section } from "@/components/ui/section";
import { FadeUp, SplitText } from "@/components/ui/split-text";
import { JsonLd } from "@/components/ui/json-ld";
import { SiteImage } from "@/components/ui/site-image";
import { TrackView } from "@/components/ui/tracked";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { formatPrice, productJsonLd } from "@/lib/tienda";

type Params = { slug: string };

const seoSuffix: Record<Producto["categoria"], string> = {
  meditaciones: "meditaciones guiadas para descargar",
  "mapas-de-tarot": "Mapas de Tarot online",
  lecturas: "lectura de tarot online",
  autoconocimiento: "Matriz del Destino online",
  sesiones: "tarot online",
  terapias: "terapia energética online",
  espacios: "limpieza energética a distancia",
};

const comprables = productos.filter((producto) => producto.precio !== null);

export function generateStaticParams() {
  return comprables.map((producto) => ({ slug: producto.slug }));
}

export const dynamicParams = false;

export const revalidate = 3600;

function seoTitle(producto: Producto) {
  const suffix = seoSuffix[producto.categoria];
  const base = producto.nombre.length + suffix.length < 46 ? `${producto.nombre}: ${suffix}` : producto.nombre;
  return `${base} | Despierta con Tati`;
}

function seoDescription(producto: Producto) {
  const price = producto.precio === null ? "" : ` ${formatPrice(producto.precio)}.`;
  const full = `${producto.frase}${price} ${producto.formato}.`;
  return full.length <= 170 ? full : producto.frase;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const producto = getProducto(slug);
  if (!producto) return {};
  return pageMetadata({ title: seoTitle(producto), description: seoDescription(producto), path: `/tienda/${producto.slug}` });
}

function relacionados(producto: Producto) {
  const visibles = comprables.filter((item) => vigente(item.ventana));
  const misma = visibles.filter((item) => item.categoria === producto.categoria && item.slug !== producto.slug);
  const otros = visibles.filter((item) => item.categoria !== producto.categoria && item.destacado);
  return [...misma, ...otros].slice(0, 3);
}

function requirements(producto: Producto) {
  const copy = fichaProducto;
  if (producto.tipo === "meditacion") return [copy.requirementsMeditation];
  if (producto.tipo === "sesion") return [copy.requirementsSession];
  if (producto.tipo === "espacio") return [copy.requirementsSpace];
  if (producto.categoria === "autoconocimiento" || producto.categoria === "mapas-de-tarot" || producto.regalo) {
    return [copy.requirementsBirthday, copy.requirementsReading];
  }
  return [producto.formato.includes("PDF") ? copy.requirementsPdf : copy.requirementsReading];
}

export default async function ProductoPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const producto = getProducto(slug);
  if (!producto || producto.precio === null) notFound();

  const copy = fichaProducto;
  const categoria = categorias.find((item) => item.id === producto.categoria);
  const audios = producto.tipo === "meditacion";
  const calculadora = producto.calculadora ? copy.calculadoras[producto.calculadora] : undefined;
  const schema = productJsonLd(producto);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Tienda", path: "/tienda" },
            { name: producto.nombre, path: `/tienda/${producto.slug}` },
          ]),
          ...(schema ? [schema] : []),
        ]}
      />
      <TrackView event="ver_producto" data={{ producto: producto.slug }} />

      <section className="relative overflow-hidden bg-rosa-polvo pb-14 pt-28 sm:pb-20 sm:pt-36">
        <Blobs variant="b" />
        <div className="container-page relative grid items-end gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-8">
            <FadeUp>
              <Link
                href={`/tienda#${producto.categoria}`}
                className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink-soft hover:text-ciruela"
              >
                <ArrowLeft size={16} strokeWidth={1.25} aria-hidden className="transition-transform duration-500 group-hover:-translate-x-1" />
                {copy.back}
              </Link>
            </FadeUp>
            <FadeUp as="p" delay={100} className="eyebrow mb-5 mt-6">
              {categoria?.nav}
            </FadeUp>
            <SplitText as="h1" text={producto.nombre} className="max-w-4xl text-h1" delay={150} />
            <FadeUp as="p" delay={450} className="mt-6 max-w-2xl font-serif text-[clamp(1.35rem,1.15rem+0.9vw,1.9rem)] italic leading-snug text-ink-soft">
              {producto.frase}
            </FadeUp>
          </div>
          <div className="w-full max-w-[22rem] lg:col-span-4 lg:max-w-none">
            <SiteImage name={producto.imagen} priority sizes="(min-width: 1024px) 30vw, 22rem" className="aspect-[4/5] shadow-[0_30px_60px_-35px_rgba(63,46,58,0.45)]" />
          </div>
        </div>
      </section>

      <Section tone="crema" className="!pt-14 sm:!pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-16">
          <div className="lg:col-span-7">
            <p className="max-w-2xl text-lead">{producto.descripcion}</p>
            {producto.beneficio && (
              <p className="mt-8 max-w-2xl rounded-[1.25rem] bg-lavanda/70 px-7 py-6 font-serif text-[clamp(1.4rem,1.2rem+0.8vw,1.8rem)] italic leading-snug text-ciruela">
                {producto.beneficio}
              </p>
            )}
            {producto.tiradas && (
              <div className="mt-10">
                <h2 className="text-h3">{producto.tiradasTitulo ?? copy.tiradas}</h2>
                <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                  {producto.tiradas.map((item) => (
                    <li key={item.id} className="rounded-[1.25rem] border border-ciruela/10 bg-white/60 p-5">
                      <p className="font-serif text-[1.35rem] leading-tight">{item.nombre}</p>
                      <p className="mt-2 text-sm text-ink-soft">{item.frase}</p>
                      <p className="mt-3 text-sm text-malva-deep">
                        {[item.linea && `${copy.lineaTemporal}: ${item.linea}`, item.cartas && `${item.cartas} cartas`].filter(Boolean).join(" · ")}
                      </p>
                      {item.posiciones && <p className="mt-2 text-sm text-ink-soft">{item.posiciones.join(" · ")}</p>}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {producto.regalo && vigente(producto.regalo.ventana) && (
              <div className="mt-8 rounded-[1.25rem] bg-ciruela p-6 text-crema sm:p-8">
                <p className="eyebrow text-dorado">{producto.regalo.eyebrow}</p>
                <p className="mt-3 font-serif text-[1.6rem] leading-tight">{producto.regalo.title}</p>
                <p className="mt-3 text-crema/80">{producto.regalo.text}</p>
                <ul className="mt-5 space-y-2">
                  {producto.regalo.items.map((item) => (
                    <li key={item} className="flex items-baseline gap-3">
                      <Check size={16} strokeWidth={1.5} aria-hidden className="shrink-0 translate-y-0.5 text-dorado" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {audios && (
              <div className="mt-8 flex flex-col gap-4 rounded-[1.25rem] bg-salvia p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
                <div>
                  <p className="font-serif text-[1.5rem] leading-tight">{tiendaPage.compania.title}</p>
                  <p className="mt-1 text-ink-soft">{tiendaPage.compania.text}</p>
                </div>
                <Button href={tiendaPage.compania.href} variant="secondary" className="shrink-0">
                  {tiendaPage.compania.cta}
                </Button>
              </div>
            )}
            {calculadora && producto.calculadora && (
              <div className="mt-8 flex flex-col gap-4 rounded-[1.25rem] bg-ciruela p-6 text-crema sm:flex-row sm:items-center sm:justify-between sm:p-7">
                <div>
                  <p className="font-serif text-[1.5rem] leading-tight">{calculadora.title}</p>
                  <p className="mt-1 text-crema/75">{calculadora.text}</p>
                </div>
                <Button href={producto.calculadora} tone="dark" className="shrink-0">
                  {calculadora.cta}
                </Button>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1">
            <div className="lg:sticky lg:top-28">
              <BuyBox producto={producto} />
            </div>
          </div>

          <div className="space-y-12 lg:col-span-7">
            {audios ? (
              <div>
                <h2 className="text-h3">{copy.includesAudios}</h2>
                <ul className="mt-5 divide-y divide-ciruela/10 border-y border-ciruela/10">
                  {producto.incluye.map((item) => (
                    <li key={item.titulo} className="flex items-baseline justify-between gap-6 py-3.5">
                      <span className="flex items-baseline gap-3">
                        <Check size={16} strokeWidth={1.5} aria-hidden className="shrink-0 translate-y-0.5 text-malva-deep" />
                        {item.titulo}
                      </span>
                      {item.detalle && <span className="nums shrink-0 font-serif text-lg text-ink-soft">{item.detalle}</span>}
                    </li>
                  ))}
                </ul>
                {producto.duracionTotal && (
                  <p className="mt-4 flex justify-between gap-6 text-ink-soft">
                    <span>{copy.total}</span>
                    <span className="nums font-serif text-xl text-ciruela">{producto.duracionTotal}</span>
                  </p>
                )}
              </div>
            ) : (
              <div>
                <h2 className="eyebrow">{producto.incluyeTitulo ?? copy.includes}</h2>
                <p className="mt-3 text-ink-soft">{producto.incluye.map((item) => item.titulo).join(" · ")}</p>
              </div>
            )}

            <div>
              <dl className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-[1.25rem] bg-lavanda/70 p-6">
                  <dt className="eyebrow">{copy.format}</dt>
                  <dd className="mt-3 font-serif text-[1.4rem] leading-snug">{producto.formato}</dd>
                  {producto.directo && (
                    <dd className="mt-4 border-t border-ciruela/10 pt-4 text-ink">
                      <span className="eyebrow block">{copy.directo}</span>
                      {producto.directo.map((item) => (
                        <span key={item.duracion} className="nums mt-2 block">
                          {copy.directoItem(item.duracion, formatPrice(item.precio))}
                        </span>
                      ))}
                    </dd>
                  )}
                </div>
                <div className="rounded-[1.25rem] bg-salvia p-6">
                  <dt className="eyebrow">{copy.delivery}</dt>
                  <dd className="mt-3 text-ink">{producto.entrega}</dd>
                </div>
              </dl>
            </div>

            {producto.paraQuien.length > 0 && (
              <div>
                <h2 className="text-h3">{copy.forWhom}</h2>
                <ul className="mt-5 space-y-3">
                  {producto.paraQuien.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-ink-soft">
                      <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-dorado" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h2 className="text-h3">{copy.requirements}</h2>
              <ul className="mt-5 space-y-3">
                {requirements(producto).map((item) => (
                  <li key={item} className="flex items-start gap-3 text-ink-soft">
                    <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-dorado" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="rounded-[1.25rem] border border-ciruela/10 p-6 text-sm text-ink-soft">{copy.wellbeing}</p>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="lavanda" labelledBy="relacionados">
        <div>
          <h2 id="relacionados" className="text-h2">
            {copy.related}
          </h2>
        </div>
        <ul className="mt-12 grid gap-5 md:grid-cols-3">
          {relacionados(producto).map((item) => (
            <li key={item.slug}>
              <ProductCard producto={item} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
