import { NextResponse } from "next/server";
import { editSale, removeSale } from "@/services/sale.service";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    const data = await request.json();
    const updatedSale = await editSale(id, data);
    return NextResponse.json(updatedSale, { status: 200 });
  } catch (error) {
    console.error("API PUT error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to update sale";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    await removeSale(id);
    return NextResponse.json(
      { message: "Deleted successfully" },
      { status: 200 },
    );
  } catch (error) {
    console.error("API DELETE error:", error);
    const message =
      error instanceof Error ? error.message : "Failed to delete sale";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
