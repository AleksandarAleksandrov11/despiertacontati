import { NextResponse, type NextRequest } from "next/server";
import { leerMatriz, leerGenero } from "@/lib/interpretaciones";
import { parsearFecha } from "@/lib/matriz";

export async function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const fecha = parsearFecha(params.get("fecha"));
  if (!fecha) {
    return NextResponse.json({ ok: false, error: "invalid_data" }, { status: 400 });
  }
  const { origen, lecturas } = await leerMatriz(fecha, leerGenero(params.get("genero")));
  return NextResponse.json(lecturas, {
    headers: { "Cache-Control": "private, max-age=300", "X-Robots-Tag": "noindex, nofollow", "X-Origen-Textos": origen },
  });
}
