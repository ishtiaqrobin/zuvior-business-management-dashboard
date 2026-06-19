"use server";

import { revalidatePath } from "next/cache";
import {
  createSale,
  editSale,
  removeSale,
} from "@/services/sale.service";
import { SaleFormData } from "@/types/sale";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface ActionResult<T = void> {
  success: boolean;
  message: string;
  data?: T;
}

// ─── Actions ──────────────────────────────────────────────────────────────────

export async function addSaleAction(
  formData: SaleFormData,
): Promise<ActionResult> {
  try {
    await createSale(formData);
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/report");
    return { success: true, message: "Sale added successfully!" };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to add sale";
    return { success: false, message };
  }
}

export async function updateSaleAction(
  id: string,
  formData: SaleFormData,
): Promise<ActionResult> {
  try {
    await editSale(id, formData);
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/report");
    return { success: true, message: "Sale updated successfully!" };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update sale";
    return { success: false, message };
  }
}

export async function deleteSaleAction(id: string): Promise<ActionResult> {
  try {
    await removeSale(id);
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/report");
    return { success: true, message: "Sale deleted successfully!" };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to delete sale";
    return { success: false, message };
  }
}
