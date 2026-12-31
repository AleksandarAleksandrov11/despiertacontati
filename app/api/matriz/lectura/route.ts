import { NextResponse, type NextRequest } from "next/server";
import { leerMatriz, leerGenero } from "@/lib/interpretaciones";
import { parsearFecha } from "@/lib/matriz";

export function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  const fecha = parsearFecha(params.get("fecha"));
  if (!fecha) {
    return NextResponse.json({ ok: false, error: "invalid_data" }, { status: 400 });
  }
  return NextResponse.json(leerMatriz(fecha, leerGenero(params.get("genero"))), {
    headers: { "Cache-Control": "private, max-age=3600", "X-Robots-Tag": "noindex, nofollow" },
  });
}
