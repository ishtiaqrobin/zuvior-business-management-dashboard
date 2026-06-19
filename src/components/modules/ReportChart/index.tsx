"use client";

import { MonthlySaleChart } from "./MonthlySaleChart";
import { ProfitLossChart } from "./ProfitLossChart";
import { MonthlyChartData, SaleTotals } from "@/types/sale";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, TrendingUp, TrendingDown, Package } from "lucide-react";
import { cn } from "@/lib/utils";

interface ReportChartsProps {
    chartData: MonthlyChartData[];
    totals: SaleTotals;
}

export function ReportCharts({ chartData, totals }: ReportChartsProps) {
    const summaryCards = [
        {
            title: "Total Revenue",
            value: `Tk ${totals.totalSell.toLocaleString()}`,
            icon: DollarSign,
            colorClass: "border-emerald-100 dark:border-emerald-500/20",
            iconColorClass:
                "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400",
        },
        {
            title: "Total Cost",
            value: `Tk ${totals.totalBuy.toLocaleString()}`,
            icon: DollarSign,
            colorClass: "border-orange-100 dark:border-orange-500/20",
            iconColorClass:
                "bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400",
        },
        {
            title: "Net Profit / Loss",
            value: `Tk ${totals.totalProfit.toLocaleString()}`,
            icon: totals.totalProfit >= 0 ? TrendingUp : TrendingDown,
            colorClass: "border-indigo-100 dark:border-indigo-500/20",
            iconColorClass:
                "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400",
            valueClass:
                totals.totalProfit >= 0
                    ? "text-indigo-600 dark:text-indigo-400"
                    : "text-red-500",
        },
        {
            title: "Total Items Sold",
            value: `${totals.totalQuantity} Pairs`,
            icon: Package,
            colorClass: "border-sky-100 dark:border-sky-500/20",
            iconColorClass:
                "bg-sky-100 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400",
        },
    ];

    return (
        <div className="space-y-6">
            {/* Summary stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {summaryCards.map((card) => {
                    const Icon = card.icon;
                    return (
                        <Card
                            key={card.title}
                            className={cn("shadow-sm hover:shadow-lg duration-300", card.colorClass)}
                        >
                            <CardHeader className="flex flex-row items-center justify-between pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">
                                    {card.title}
                                </CardTitle>
                                <div className={cn("p-2 rounded-lg", card.iconColorClass)}>
                                    <Icon className="h-4 w-4" />
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div
                                    className={cn(
                                        "text-2xl font-bold tracking-tight",
                                        "valueClass" in card ? card.valueClass : "",
                                    )}
                                >
                                    {card.value}
                                </div>
                            </CardContent>
                        </Card>
                    );
                })}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <MonthlySaleChart data={chartData} />
                <ProfitLossChart data={chartData} />
            </div>
        </div>
    );
}
