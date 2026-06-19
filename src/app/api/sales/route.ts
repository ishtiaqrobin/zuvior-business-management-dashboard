import { NextResponse } from "next/server";
import {
  getPaginatedSales,
  getFilteredSalesForExport,
  createSale,
} from "@/services/sale.service";
import { SaleFilters } from "@/types/sale";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const filters: SaleFilters = {
      year: searchParams.get("year") ?? undefined,
      monthIndex: searchParams.get("monthIndex") ?? undefined,
      startDate: searchParams.get("startDate") ?? undefined,
      endDate: searchParams.get("endDate") ?? undefined,
      query: searchParams.get("q") ?? undefined,
      location: searchParams.get("location") ?? undefined,
    };

    const isExport = searchParams.get("export") === "true";

    if (isExport) {
      const result = await getFilteredSalesForExport(filters);
      return NextResponse.json(result);
    }

    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");

    const result = await getPaginatedSales(filters, page, limit);
    return NextResponse.json(result);
  } catch (error) {
    console.error("API GET error:", error);
    return NextResponse.json(
      { error: "Failed to fetch sales data" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const newSale = await createSale(data);
    return NextResponse.json(newSale, { status: 201 });
  } catch (error) {
    console.error("API POST error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to add sale data";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
