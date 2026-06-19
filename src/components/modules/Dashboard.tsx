"use client";

import { useCallback, useEffect, useState } from "react";
import { format } from "date-fns";
import { Plus, Download } from "lucide-react";
import { Sale } from "@/types/sale";
import * as XLSX from "xlsx";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { toast } from "sonner";
import { SalesTable } from "./SalesTable/SalesTable";
import { SalesPagination } from "./Pagination/SalesPagination";
import { SaleModal } from "./SaleModal/SaleModal";
import { StatsCards } from "./StatsCard/StatsCards";
import { SalesFilters } from "./Search&Filtering/SalesFilters";
import { SheetGuide } from "./SheetGuide";

export function Dashboard() {
    const [sales, setSales] = useState<Sale[]>([]);
    const [loading, setLoading] = useState(true);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [editingSale, setEditingSale] = useState<Sale | null>(null);

    // Filtering & Pagination states
    const [filterYear, setFilterYear] = useState("2026");
    const [filterMonthSelect, setFilterMonthSelect] = useState("all");
    const [startDate, setStartDate] = useState<Date | undefined>(undefined);
    const [endDate, setEndDate] = useState<Date | undefined>(undefined);
    const [searchQuery, setSearchQuery] = useState("");
    const [locationFilter, setLocationFilter] = useState("all");
    const [locations, setLocations] = useState<string[]>([]);

    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(20);
    const [totalPages, setTotalPages] = useState(1);
    const [totalItems, setTotalItems] = useState(0);

    // Totals state
    const [totals, setTotals] = useState({
        totalSell: 0,
        totalBuy: 0,
        totalProfit: 0,
        totalQuantity: 0
    });

    // Form states
    const [formData, setFormData] = useState({
        date: format(new Date(), "yyyy-MM-dd"),
        customerName: "",
        customerLocation: "",
        productName: "",
        quantity: 1,
        buyPriceUnit: 0,
        sellPriceUnit: 0,
    });

    const fetchSales = useCallback(async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            params.append("page", currentPage.toString());
            params.append("limit", itemsPerPage.toString());
            if (filterYear) params.append("year", filterYear);
            if (filterMonthSelect && filterMonthSelect !== "all") params.append("monthIndex", filterMonthSelect);
            if (startDate) params.append("startDate", format(startDate, "yyyy-MM-dd"));
            if (endDate) params.append("endDate", format(endDate, "yyyy-MM-dd"));
            if (searchQuery) params.append("q", searchQuery);
            if (locationFilter && locationFilter !== "all") params.append("location", locationFilter);

            const res = await fetch(`/api/sales?${params.toString()}`);
            const data = await res.json();

            if (data.sales) {
                setSales(data.sales);
                setTotals(data.totals);
                setTotalPages(data.pagination.totalPages);
                setTotalItems(data.pagination.totalItems);
                setLocations(data.locations || []);
            }
        } catch {
            toast.error("Failed to load data");
        } finally {
            setLoading(false);
        }
    }, [currentPage, itemsPerPage, filterYear, filterMonthSelect, startDate, endDate, searchQuery, locationFilter]);

    useEffect(() => {
        fetchSales();
    }, [fetchSales]);

    const resetFilters = () => {
        setFilterYear("2026");
        setFilterMonthSelect("all");
        setStartDate(undefined);
        setEndDate(undefined);
        setSearchQuery("");
        setLocationFilter("all");
        setCurrentPage(1);
    };

    const handleExport = async () => {
        try {
            toast.info("Generating Excel file...");
            const params = new URLSearchParams();
            params.append("export", "true");
            if (filterYear) params.append("year", filterYear);
            if (filterMonthSelect && filterMonthSelect !== "all") params.append("monthIndex", filterMonthSelect);
            if (startDate) params.append("startDate", format(startDate, "yyyy-MM-dd"));
            if (endDate) params.append("endDate", format(endDate, "yyyy-MM-dd"));
            if (searchQuery) params.append("q", searchQuery);
            if (locationFilter && locationFilter !== "all") params.append("location", locationFilter);

            const res = await fetch(`/api/sales?${params.toString()}`);
            const data = await res.json();

            if (!data.sales || data.sales.length === 0) {
                toast.error("No data found to export");
                return;
            }

            // Prepare data for Excel
            const exportData = data.sales.map((sale: Sale) => ({
                "Date": sale.date,
                "Customer Name": sale.customerName,
                "Location": sale.customerLocation,
                "Product Name": sale.productName,
                "Quantity": sale.quantity,
                "Buy Price (Unit)": sale.buyPriceUnit,
                "Sell Price (Unit)": sale.sellPriceUnit,
                "Total Buy": sale.totalBuy,
                "Total Sell": sale.totalSell,
                "Profit/Loss": sale.profitOrLoss,
                "Profit State": sale.profitOrLoss >= 0 ? "Profit" : "Loss"
            }));

            // Create worksheet
            const ws = XLSX.utils.json_to_sheet(exportData);
            const wb = XLSX.utils.book_new();
            XLSX.utils.book_append_sheet(wb, ws, "Sales Data");

            // Save file
            const fileName = `Sales_Report_${format(new Date(), "yyyy-MM-dd_HH-mm")}.xlsx`;
            XLSX.writeFile(wb, fileName);
            toast.success("Excel file downloaded successfully");
        } catch {
            toast.error("Failed to export data");
        }
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const openAddDialog = () => {
        setEditingSale(null);
        setFormData({
            date: format(new Date(), "yyyy-MM-dd"),
            customerName: "",
            customerLocation: "",
            productName: "",
            quantity: 1,
            buyPriceUnit: 0,
            sellPriceUnit: 0,
        });
        setIsDialogOpen(true);
    };

    const openEditDialog = (sale: Sale) => {
        setEditingSale(sale);
        setFormData({
            date: sale.date,
            customerName: sale.customerName,
            customerLocation: sale.customerLocation,
            productName: sale.productName,
            quantity: sale.quantity,
            buyPriceUnit: sale.buyPriceUnit,
            sellPriceUnit: sale.sellPriceUnit,
        });
        setIsDialogOpen(true);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Client-side validation
        if (Number(formData.quantity) <= 0) {
            return toast.error("Quantity must be a positive number");
        }
        if (Number(formData.buyPriceUnit) < 0) {
            return toast.error("Buy price cannot be negative");
        }
        if (Number(formData.sellPriceUnit) < 0) {
            return toast.error("Sell price cannot be negative");
        }

        try {
            if (editingSale) {
                const res = await fetch(`/api/sales/${editingSale.id}`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(formData),
                });
                if (res.ok) {
                    toast.success("Data updated successfully");
                    fetchSales();
                    setIsDialogOpen(false);
                } else {
                    const data = await res.json();
                    toast.error(data.error || "Failed to update data");
                }
            } else {
                const res = await fetch("/api/sales", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(formData),
                });
                if (res.ok) {
                    toast.success("Data added successfully");
                    fetchSales();
                    setIsDialogOpen(false);
                } else {
                    const data = await res.json();
                    toast.error(data.error || "Failed to add data");
                }
            }
        } catch {
            toast.error("An error occurred");
        }
    };

    const handleDelete = async (id: string) => {
        try {
            const res = await fetch(`/api/sales/${id}`, { method: "DELETE" });
            if (res.ok) {
                toast.success("Record deleted");
                fetchSales();
            } else {
                toast.error("Failed to delete record");
            }
        } catch {
            toast.error("An error occurred");
        }
    };

    const totalItemsSold = totals.totalQuantity;
    const totalSalesAmount = totals.totalSell;
    const totalBuyAmount = totals.totalBuy;
    const totalProfit = totals.totalProfit;

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Business Dashboard</h1>
                    <p className="text-muted-foreground">Manage your offline and online shoe sales easily.</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                    <Button onClick={openAddDialog} className="shrink-0 gap-2 cursor-pointer">
                        <Plus size={16} /> Add New Sale
                    </Button>
                    <Button onClick={handleExport} variant="outline" className="gap-2 border-green-500 text-green-600 hover:bg-green-50 cursor-pointer">
                        <Download size={16} /> Export to Excel
                    </Button>

                    {/* <SheetGuide /> */}
                </div>
            </div>

            <StatsCards
                totalSalesAmount={totalSalesAmount}
                totalBuyAmount={totalBuyAmount}
                totalProfit={totalProfit}
                totalItemsSold={totalItemsSold}
            />

            <Card>
                <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        {/* <div>
                            <CardTitle>Sales History</CardTitle>
                            <CardDescription>Filtering and managing your shoe sales data.</CardDescription>
                        </div> */}
                        <SalesFilters
                            searchQuery={searchQuery}
                            onSearchChange={(query) => {
                                setSearchQuery(query);
                                setCurrentPage(1);
                            }}
                            locationFilter={locationFilter}
                            onLocationChange={(val) => {
                                setLocationFilter(val);
                                setCurrentPage(1);
                            }}
                            locations={locations}
                            filterYear={filterYear}
                            onYearChange={(val) => {
                                setFilterYear(val);
                                setStartDate(undefined);
                                setEndDate(undefined);
                                setCurrentPage(1);
                            }}
                            filterMonthSelect={filterMonthSelect}
                            onMonthChange={(val) => {
                                setFilterMonthSelect(val);
                                setStartDate(undefined);
                                setEndDate(undefined);
                                setCurrentPage(1);
                            }}
                            startDate={startDate}
                            onStartDateChange={(date) => {
                                setStartDate(date);
                                setFilterYear("");
                                setFilterMonthSelect("all");
                                setCurrentPage(1);
                            }}
                            endDate={endDate}
                            onEndDateChange={(date) => {
                                setEndDate(date);
                                setFilterYear("");
                                setFilterMonthSelect("all");
                                setCurrentPage(1);
                            }}
                            onReset={resetFilters}
                        />
                    </div>
                </CardHeader>
                <CardContent>
                    {loading ? (
                        <div className="text-center p-8 text-muted-foreground">Loading data...</div>
                    ) : sales.length === 0 ? (
                        <div className="text-center p-8 text-muted-foreground">No sales data found. Click Add New Sale to start.</div>
                    ) : (
                        <SalesTable
                            sales={sales}
                            onEdit={openEditDialog}
                            onDelete={handleDelete}
                        />
                    )}
                </CardContent>
                {/* Pagination */}
                <SalesPagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalItems={totalItems}
                    itemsPerPage={itemsPerPage}
                    salesCount={sales.length}
                    onPageChange={setCurrentPage}
                    onLimitChange={(limit) => {
                        setItemsPerPage(limit);
                        setCurrentPage(1);
                    }}
                />
            </Card>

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
