import { getSales, addSale, updateSale, deleteSale } from "@/lib/db";
import { MonthlyChartData, PaginatedSalesResult, Sale, SaleFilters, SaleFormData, SaleTotals } from "@/types/sale";
import { v4 as uuidv4 } from "uuid";
import { format, parseISO, startOfMonth } from "date-fns";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function applyFilters(sales: Sale[], filters: SaleFilters): Sale[] {
  let filtered = [...sales];

  const { year, monthIndex, startDate, endDate, query, location } = filters;

  if (year && monthIndex) {
    const formattedMonth = `${year}-${monthIndex.padStart(2, "0")}`;
    filtered = filtered.filter((s) => s.date.startsWith(formattedMonth));
  } else if (year) {
    filtered = filtered.filter((s) => s.date.startsWith(year));
  }

  if (startDate && endDate) {
    filtered = filtered.filter((s) => s.date >= startDate && s.date <= endDate);
  } else if (startDate) {
    filtered = filtered.filter((s) => s.date >= startDate);
  } else if (endDate) {
    filtered = filtered.filter((s) => s.date <= endDate);
  }

  if (query) {
    const q = query.toLowerCase();
    filtered = filtered.filter(
      (s) =>
        s.customerName.toLowerCase().includes(q) ||
        s.productName.toLowerCase().includes(q),
    );
  }

  if (location) {
    filtered = filtered.filter((s) => s.customerLocation === location);
  }

  return filtered;
}

function calcTotals(sales: Sale[]): SaleTotals {
  return sales.reduce(
    (acc, s) => {
      acc.totalSell += s.totalSell;
      acc.totalBuy += s.totalBuy;
      acc.totalProfit += s.profitOrLoss;
      acc.totalQuantity += s.quantity;
      return acc;
    },
    { totalSell: 0, totalBuy: 0, totalProfit: 0, totalQuantity: 0 },
  );
}

function validateSaleData(data: SaleFormData) {
  const quantity = Number(data.quantity);
  const buyPriceUnit = Number(data.buyPriceUnit);
  const sellPriceUnit = Number(data.sellPriceUnit);

  if (!data.date || !data.customerName || !data.productName) {
    throw new Error("Missing required fields: date, customerName, productName");
  }
  if (isNaN(quantity) || quantity <= 0) {
    throw new Error("Quantity must be a positive number");
  }
  if (isNaN(buyPriceUnit) || buyPriceUnit < 0) {
    throw new Error("Buy price must be zero or positive");
  }
  if (isNaN(sellPriceUnit) || sellPriceUnit < 0) {
    throw new Error("Sell price must be zero or positive");
  }

  return { quantity, buyPriceUnit, sellPriceUnit };
}

// ─── Service Functions ────────────────────────────────────────────────────────

/**
 * Filtered & paginated sales list.
 * Used by Server Components and Server Actions.
 */
export async function getPaginatedSales(
  filters: SaleFilters,
  page: number = 1,
  limit: number = 20,
): Promise<PaginatedSalesResult> {
  const allSales = await getSales();

  // All unique locations (from unfiltered data for the dropdown)
  const locations = Array.from(
    new Set(allSales.map((s) => s.customerLocation)),
  ).filter(Boolean) as string[];

  const filtered = applyFilters(allSales, filters);

  // Sort newest-first
  filtered.sort((a, b) => b.createdAt - a.createdAt);

  const totals = calcTotals(filtered);
  const totalItems = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / limit));
  const startIndex = (page - 1) * limit;
  const paginatedSales = filtered.slice(startIndex, startIndex + limit);

  return {
    sales: paginatedSales,
    totals,
    locations,
    pagination: { totalItems, totalPages, currentPage: page, limit },
  };
}

/**
 * All sales that match the given filters (no pagination).
 * Used for Export-to-Excel and Report charts.
 */
export async function getFilteredSalesForExport(
  filters: SaleFilters = {},
): Promise<{ sales: Sale[]; totals: SaleTotals; locations: string[] }> {
  const allSales = await getSales();

  const locations = Array.from(
    new Set(allSales.map((s) => s.customerLocation)),
  ).filter(Boolean) as string[];

  const filtered = applyFilters(allSales, filters);
  filtered.sort((a, b) => b.createdAt - a.createdAt);

  return { sales: filtered, totals: calcTotals(filtered), locations };
}

/**
 * Monthly aggregated data for the report charts.
 */
export async function getMonthlySalesChartData(): Promise<MonthlyChartData[]> {
  const allSales = await getSales();

  const grouped = allSales.reduce(
    (acc: Record<string, MonthlyChartData>, sale) => {
      let month: string;
      let sortKey: number;

      try {
        const d = parseISO(sale.date);
        month = format(d, "MMM yyyy");
        sortKey = startOfMonth(d).getTime();
      } catch {
        return acc;
      }

      if (!acc[month]) {
        acc[month] = { month, totalSale: 0, profitOrLoss: 0, sortKey };
      }
      acc[month].totalSale += sale.totalSell;
      acc[month].profitOrLoss += sale.profitOrLoss;
      return acc;
    },
    {},
  );

  return Object.values(grouped).sort((a, b) => a.sortKey - b.sortKey);
}

/**
 * Create a new sale record.
 */
export async function createSale(data: SaleFormData): Promise<Sale> {
  const { quantity, buyPriceUnit, sellPriceUnit } = validateSaleData(data);

  const totalBuy = quantity * buyPriceUnit;
  const totalSell = quantity * sellPriceUnit;

  const newSale: Sale = {
    id: uuidv4(),
    date: data.date,
    customerName: data.customerName,
    customerLocation: data.customerLocation || "",
    productName: data.productName,
    quantity,
    buyPriceUnit,
    sellPriceUnit,
    totalBuy,
    totalSell,
    profitOrLoss: totalSell - totalBuy,
    createdAt: Date.now(),
  };

  await addSale(newSale);
  return newSale;
}

/**
 * Update an existing sale record.
 */
export async function editSale(id: string, data: SaleFormData): Promise<Sale> {
  const { quantity, buyPriceUnit, sellPriceUnit } = validateSaleData(data);

  const totalBuy = quantity * buyPriceUnit;
  const totalSell = quantity * sellPriceUnit;

  const updatedSale: Sale = {
    id,
    date: data.date,
    customerName: data.customerName,
    customerLocation: data.customerLocation || "",
    productName: data.productName,
    quantity,
    buyPriceUnit,
    sellPriceUnit,
    totalBuy,
    totalSell,
    profitOrLoss: totalSell - totalBuy,
    createdAt: Date.now(),
  };

  await updateSale(updatedSale);
  return updatedSale;
}

/**
 * Delete a sale record by id.
 */
export async function removeSale(id: string): Promise<void> {
  await deleteSale(id);
}
