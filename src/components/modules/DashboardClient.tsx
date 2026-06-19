"use client";

import { useState, useTransition, useOptimistic, useCallback, useMemo } from "react";
import { flushSync } from "react-dom";
import { format } from "date-fns";
import { Plus, Download } from "lucide-react";
import { Sale, DashboardClientProps, FormData, SaleTotals } from "@/types/sale";
import * as XLSX from "xlsx";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { toast } from "sonner";
import { SalesTable } from "./SalesTable/SalesTable";
import { SalesPagination } from "./Pagination/SalesPagination";
import { SaleModal } from "./SaleModal/SaleModal";
import { StatsCards } from "./StatsCard/StatsCards";
import { SalesFilters } from "./Search&Filtering/SalesFilters";
import { addSaleAction, updateSaleAction, deleteSaleAction } from "@/actions/sale.actions";
import { useRouter, usePathname } from "next/navigation";

// ─── Optimistic reducer ───────────────────────────────────────────────────────

type OptimisticAction =
    | { type: "add"; sale: Sale }
    | { type: "update"; sale: Sale }
    | { type: "delete"; id: string };

function salesReducer(current: Sale[], action: OptimisticAction): Sale[] {
    switch (action.type) {
        case "add":
            return [action.sale, ...current];
        case "update":
            return current.map(s => s.id === action.sale.id ? action.sale : s);
        case "delete":
            return current.filter(s => s.id !== action.id);
    }
}

// ─── Totals helper ────────────────────────────────────────────────────────────

function calcTotals(sales: Sale[]): SaleTotals {
    return sales.reduce(
        (acc, s) => ({
            totalSell: acc.totalSell + s.totalSell,
            totalBuy: acc.totalBuy + s.totalBuy,
            totalProfit: acc.totalProfit + s.profitOrLoss,
            totalQuantity: acc.totalQuantity + s.quantity,
        }),
        { totalSell: 0, totalBuy: 0, totalProfit: 0, totalQuantity: 0 },
    );
}

// ─── Build a temp Sale from form data (for optimistic add/update) ─────────────

function buildTempSale(formData: FormData, id: string = crypto.randomUUID()): Sale {
    const quantity = Number(formData.quantity);
    const buyPriceUnit = Number(formData.buyPriceUnit);
    const sellPriceUnit = Number(formData.sellPriceUnit);
    const totalBuy = quantity * buyPriceUnit;
    const totalSell = quantity * sellPriceUnit;
    return {
        id,
        date: formData.date,
        customerName: formData.customerName,
        customerLocation: formData.customerLocation || "",
        productName: formData.productName,
        quantity,
        buyPriceUnit,
        sellPriceUnit,
        totalBuy,
        totalSell,
        profitOrLoss: totalSell - totalBuy,
        createdAt: Date.now(),
    };
}

// ─── Default form ─────────────────────────────────────────────────────────────

const DEFAULT_FORM: FormData = {
    date: format(new Date(), "yyyy-MM-dd"),
    customerName: "",
    customerLocation: "",
    productName: "",
    quantity: 1,
    buyPriceUnit: 0,
    sellPriceUnit: 0,
};

// ─── Component ────────────────────────────────────────────────────────────────

export function DashboardClient({ initialData, initialFilters }: DashboardClientProps) {
    const router = useRouter();
    const pathname = usePathname();
    const [isPending, startTransition] = useTransition();

    // ── Optimistic sales state ───────────────────────────────────────────────
    // React immediately reflects add/update/delete in the UI;
    // router.refresh() silently syncs real server data in background.

    const [optimisticSales, dispatchOptimistic] = useOptimistic(
        initialData.sales,
        salesReducer,
    );

    // Recalculate totals from the optimistic list so the Stats Cards also
    // update instantly — no waiting for router.refresh().
    const optimisticTotals = useMemo(() => calcTotals(optimisticSales), [optimisticSales]);

    // ── Modal / Form state ───────────────────────────────────────────────────
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingSale, setEditingSale] = useState<Sale | null>(null);
    const [formData, setFormData] = useState<FormData>(DEFAULT_FORM);

    // ── Filter state (synced from server via URL) ────────────────────────────
    const [filterYear, setFilterYear] = useState(initialFilters.year);
    const [filterMonthSelect, setFilterMonthSelect] = useState(initialFilters.monthIndex);
    const [startDate, setStartDate] = useState<Date | undefined>(
        initialFilters.startDate ? new Date(initialFilters.startDate) : undefined,
    );
    const [endDate, setEndDate] = useState<Date | undefined>(
        initialFilters.endDate ? new Date(initialFilters.endDate) : undefined,
    );
    const [searchQuery, setSearchQuery] = useState(initialFilters.searchQuery);
    const [locationFilter, setLocationFilter] = useState(initialFilters.locationFilter);
    const [currentPage, setCurrentPage] = useState(initialFilters.currentPage);
    const [itemsPerPage, setItemsPerPage] = useState(initialFilters.itemsPerPage);

    // ── URL navigation (for filter changes) ─────────────────────────────────

    const navigate = useCallback((overrides: Partial<{
        year: string; monthIndex: string;
        startDate: string | undefined; endDate: string | undefined;
        q: string; location: string; page: number; limit: number;
    }>) => {
        startTransition(() => {
            const params = new URLSearchParams();
            const year = overrides.year ?? filterYear;
            const month = overrides.monthIndex ?? filterMonthSelect;
            const start = "startDate" in overrides ? overrides.startDate : (startDate ? format(startDate, "yyyy-MM-dd") : undefined);
            const end = "endDate" in overrides ? overrides.endDate : (endDate ? format(endDate, "yyyy-MM-dd") : undefined);
            const q = overrides.q ?? searchQuery;
            const loc = overrides.location ?? locationFilter;
            const page = overrides.page ?? 1;
            const limit = overrides.limit ?? itemsPerPage;

            if (year && year !== "all_years") params.set("year", year);
            if (month && month !== "all") params.set("monthIndex", month);
            if (start) params.set("startDate", start);
            if (end) params.set("endDate", end);
            if (q) params.set("q", q);
            if (loc && loc !== "all") params.set("location", loc);
            params.set("page", String(page));
            params.set("limit", String(limit));

            router.push(`${pathname}?${params.toString()}`);
        });
    }, [router, pathname, filterYear, filterMonthSelect, startDate, endDate, searchQuery, locationFilter, itemsPerPage]);

    // ── Filter reset ─────────────────────────────────────────────────────────

    const resetFilters = () => {
        setFilterYear("2026"); setFilterMonthSelect("all");
        setStartDate(undefined); setEndDate(undefined);
        setSearchQuery(""); setLocationFilter("all"); setCurrentPage(1);
        navigate({ year: "2026", monthIndex: "all", startDate: undefined, endDate: undefined, q: "", location: "all", page: 1 });
    };

    // ── Export ───────────────────────────────────────────────────────────────

    const handleExport = async () => {
        try {
            toast.info("Generating Excel file...");
            const params = new URLSearchParams();
            params.set("export", "true");
            if (filterYear && filterYear !== "all_years") params.set("year", filterYear);
            if (filterMonthSelect && filterMonthSelect !== "all") params.set("monthIndex", filterMonthSelect);
            if (startDate) params.set("startDate", format(startDate, "yyyy-MM-dd"));
            if (endDate) params.set("endDate", format(endDate, "yyyy-MM-dd"));
            if (searchQuery) params.set("q", searchQuery);
            if (locationFilter && locationFilter !== "all") params.set("location", locationFilter);

            const res = await fetch(`/api/sales?${params.toString()}`);
            const data = await res.json();
            if (!data.sales?.length) { toast.error("No data to export"); return; }

            const ws = XLSX.utils.json_to_sheet(data.sales.map((s: Sale) => ({
                Date: s.date, "Customer Name": s.customerName, Location: s.customerLocation,
                "Product Name": s.productName, Quantity: s.quantity,
                "Buy Price (Unit)": s.buyPriceUnit, "Sell Price (Unit)": s.sellPriceUnit,
                "Total Buy": s.totalBuy, "Total Sell": s.totalSell,
                "Profit/Loss": s.profitOrLoss, "Profit State": s.profitOrLoss >= 0 ? "Profit" : "Loss",
            })));
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, "Sales Data");
            XLSX.writeFile(wb, `Sales_Report_${format(new Date(), "yyyy-MM-dd_HH-mm")}.xlsx`);
            toast.success("Excel file downloaded successfully");
        } catch {
            toast.error("Failed to export data");
        }
    };

    // ── Form helpers ─────────────────────────────────────────────────────────

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const openAddDialog = () => {
        setEditingSale(null);
        setFormData({ ...DEFAULT_FORM, date: format(new Date(), "yyyy-MM-dd") });
        setIsDialogOpen(true);
    };

    const openEditDialog = (sale: Sale) => {
        setEditingSale(sale);
        setFormData({
            date: sale.date, customerName: sale.customerName,
            customerLocation: sale.customerLocation, productName: sale.productName,
            quantity: sale.quantity, buyPriceUnit: sale.buyPriceUnit, sellPriceUnit: sale.sellPriceUnit,
        });
        setIsDialogOpen(true);
    };

    // ── Actions with useOptimistic ───────────────────────────────────────────
    // Pattern:
    //   1. dispatchOptimistic() → instant UI update
    //   2. await serverAction() → real mutation
    //   3. router.refresh()    → silent background sync (no flicker because real matches optimistic)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (Number(formData.quantity) <= 0) return toast.error("Quantity must be a positive number");
        if (Number(formData.buyPriceUnit) < 0) return toast.error("Buy price cannot be negative");
        if (Number(formData.sellPriceUnit) < 0) return toast.error("Sell price cannot be negative");

        // flushSync ensures the modal's close state is committed to the DOM
        // BEFORE React starts any transition re-renders (optimistic/refresh).
        // Without this, React's concurrent batching could delay the close update
        // and cause the modal to briefly re-appear during a transition render pass.
        flushSync(() => {
            setIsDialogOpen(false);
        });

        startTransition(async () => {
            if (editingSale) {
                // ── UPDATE (optimistic) ──────────────────────────────────
                const optimisticSale = buildTempSale(formData, editingSale.id);
                dispatchOptimistic({ type: "update", sale: optimisticSale });

                const result = await updateSaleAction(editingSale.id, formData);
                if (result.success) {
                    toast.success(result.message);
                    router.refresh();
                } else {
                    toast.error(result.message);
                    router.refresh();
                }
            } else {
                // ── ADD (optimistic) ─────────────────────────────────────
                const tempSale = buildTempSale(formData);
                dispatchOptimistic({ type: "add", sale: tempSale });

                const result = await addSaleAction(formData);
                if (result.success) {
                    toast.success(result.message);
                    router.refresh(); // silent background sync (replaces temp ID with real ID)
                } else {
                    toast.error(result.message);
                    router.refresh(); // revert by syncing real state
                }
            }
        });
    };

    const handleDelete = (id: string) => {
        startTransition(async () => {
            // ── DELETE (optimistic) ──────────────────────────────────────
            dispatchOptimistic({ type: "delete", id });

            const result = await deleteSaleAction(id);
            if (result.success) {
                toast.success(result.message);
                router.refresh(); // silent background sync
            } else {
                toast.error(result.message);
                router.refresh(); // revert
            }
        });
    };

    // ── Render ───────────────────────────────────────────────────────────────

    const { locations, pagination } = initialData;

    return (
        <div className="space-y-8">

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Business Dashboard</h1>
                    <p className="text-muted-foreground">Manage your offline and online shoe sales easily.</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                    <Button onClick={openAddDialog} className="shrink-0 gap-2 cursor-pointer" disabled={isPending}>
                        <Plus size={16} /> Add New Sale
                    </Button>
                    <Button onClick={handleExport} variant="outline" className="gap-2 border-green-500 text-green-600 hover:bg-green-50 cursor-pointer">
                        <Download size={16} /> Export to Excel
                    </Button>
                </div>
            </div>

            {/* Stats — driven by optimisticTotals, updates instantly */}
            <StatsCards
                totalSalesAmount={optimisticTotals.totalSell}
                totalBuyAmount={optimisticTotals.totalBuy}
                totalProfit={optimisticTotals.totalProfit}
                totalItemsSold={optimisticTotals.totalQuantity}
            />

            {/* Table + Filters */}
            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <SalesFilters
                            searchQuery={searchQuery}
                            onSearchChange={(q) => { setSearchQuery(q); setCurrentPage(1); navigate({ q, page: 1 }); }}
                            locationFilter={locationFilter}
                            onLocationChange={(loc) => { setLocationFilter(loc); setCurrentPage(1); navigate({ location: loc, page: 1 }); }}
                            locations={locations}
                            filterYear={filterYear}
                            onYearChange={(year) => { setFilterYear(year); setStartDate(undefined); setEndDate(undefined); setCurrentPage(1); navigate({ year, startDate: undefined, endDate: undefined, page: 1 }); }}
                            filterMonthSelect={filterMonthSelect}
                            onMonthChange={(monthIndex) => { setFilterMonthSelect(monthIndex); setStartDate(undefined); setEndDate(undefined); setCurrentPage(1); navigate({ monthIndex, startDate: undefined, endDate: undefined, page: 1 }); }}
                            startDate={startDate}
                            onStartDateChange={(date) => { setStartDate(date); setFilterYear(""); setFilterMonthSelect("all"); setCurrentPage(1); navigate({ year: "all_years", monthIndex: "all", startDate: date ? format(date, "yyyy-MM-dd") : undefined, page: 1 }); }}
                            endDate={endDate}
                            onEndDateChange={(date) => { setEndDate(date); setFilterYear(""); setFilterMonthSelect("all"); setCurrentPage(1); navigate({ year: "all_years", monthIndex: "all", endDate: date ? format(date, "yyyy-MM-dd") : undefined, page: 1 }); }}
                            onReset={resetFilters}
                        />
                    </div>
                </CardHeader>

                <CardContent>
                    {optimisticSales.length === 0 ? (
                        <div className="text-center p-8 text-muted-foreground">
                            No sales data found. Click &ldquo;Add New Sale&rdquo; to start.
                        </div>
                    ) : (
                        <SalesTable
                            sales={optimisticSales}
                            onEdit={openEditDialog}
                            onDelete={handleDelete}
                        />
                    )}
                </CardContent>

                <SalesPagination
                    currentPage={currentPage}
                    totalPages={pagination.totalPages}
                    totalItems={pagination.totalItems}
                    itemsPerPage={itemsPerPage}
                    salesCount={optimisticSales.length}
                    onPageChange={(page) => { setCurrentPage(page); navigate({ page }); }}
                    onLimitChange={(limit) => { setItemsPerPage(limit); setCurrentPage(1); navigate({ limit, page: 1 }); }}
                />
            </Card>

            {/* Modal */}
            <SaleModal
                isOpen={isDialogOpen}
                onOpenChange={setIsDialogOpen}
                editingSale={editingSale}
                formData={formData}
                onInputChange={handleInputChange}
                onDateChange={(date: string) => setFormData(prev => ({ ...prev, date }))}
                onSubmit={handleSubmit}
            />
        </div>
    );
}
