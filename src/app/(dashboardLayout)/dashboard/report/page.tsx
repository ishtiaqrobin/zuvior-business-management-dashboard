import {
    getMonthlySalesChartData,
    getFilteredSalesForExport,
} from "@/services/sale.service";
import { ReportCharts } from "@/components/modules/ReportChart";

export const dynamic = "force-dynamic";

export default async function ReportPage() {
    // ── Parallel data fetching ──────────────────────────────────────────────────
    // Both queries run concurrently — no waterfall
    const [chartData, overallStats] = await Promise.all([
        getMonthlySalesChartData(),
        getFilteredSalesForExport({}), // all-time totals
    ]);

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Business Reports</h1>
                <p className="text-muted-foreground">
                    Detailed analytics of your sales and profit.
                </p>
            </div>

            <ReportCharts
                chartData={chartData}
                totals={overallStats.totals}
            />
        </div>
    );
}
