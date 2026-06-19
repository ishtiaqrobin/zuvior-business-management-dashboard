import { DollarSign, TrendingUp, TrendingDown, Package, LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatsCardsProps {
    totalSalesAmount: number;
    totalBuyAmount: number;
    totalProfit: number;
    totalItemsSold: number;
}

interface StatsCardItemProps {
    title: string;
    value: string;
    description: string;
    icon: LucideIcon;
    colorClass: string;
    iconColorClass: string;
    valueClass?: string;
}

function StatsCardItem({
    title,
    value,
    description,
    icon: Icon,
    colorClass,
    iconColorClass,
    valueClass
}: StatsCardItemProps) {
    return (
        <Card className={cn("shadow-sm hover:shadow-lg duration-300", colorClass)}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">{title}</CardTitle>
                <div className={cn("p-2 rounded-lg", iconColorClass)}>
                    <Icon className="h-4 w-4" />
                </div>
            </CardHeader>
            <CardContent>
                <div className={cn("text-2xl font-bold tracking-tight", valueClass)}>{value}</div>
                <p className="text-xs text-muted-foreground mt-1">{description}</p>
            </CardContent>
        </Card>
    );
}

export function StatsCards({
    totalSalesAmount,
    totalBuyAmount,
    totalProfit,
    totalItemsSold
}: StatsCardsProps) {
    const cardData = [
        {
            title: "Total Sales Revenue",
            value: `Tk ${totalSalesAmount.toLocaleString()}`,
            description: "Total revenue generated",
            icon: DollarSign,
            colorClass: "border-emerald-100 dark:border-emerald-500/20",
            iconColorClass: "bg-emerald-100 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400",
        },
        {
            title: "Total Buy Cost",
            value: `Tk ${totalBuyAmount.toLocaleString()}`,
            description: "Total expenses on stock",
            icon: DollarSign,
            colorClass: "border-orange-100 dark:border-orange-500/20",
            iconColorClass: "bg-orange-100 dark:bg-orange-500/20 text-orange-600 dark:text-orange-400",
        },
        {
            title: "Net Profit/Loss",
            value: `Tk ${totalProfit.toLocaleString()}`,
            description: totalProfit >= 0 ? "Overall net profit" : "Overall net loss",
            icon: totalProfit >= 0 ? TrendingUp : TrendingDown,
            colorClass: "border-indigo-100 dark:border-indigo-500/20",
            iconColorClass: "bg-indigo-100 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400",
            valueClass: totalProfit >= 0 ? "text-indigo-600 dark:text-indigo-400" : "text-red-600",
        },
        {
            title: "Total Items Sold",
            value: `${totalItemsSold} Pairs`,
            description: "Volume of products sold",
            icon: Package,
            colorClass: "border-sky-100 dark:border-sky-500/20",
            iconColorClass: "bg-sky-100 dark:bg-sky-500/20 text-sky-600 dark:text-sky-400",
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {cardData.map((card, index) => (
                <StatsCardItem key={index} {...card} />
            ))}
        </div>
    );
} 
