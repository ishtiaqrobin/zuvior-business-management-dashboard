import { getPaginatedSales } from "@/services/sale.service";
import { DashboardClient } from "@/components/modules/DashboardClient";
import { SaleFilters } from "@/types/sale";

export const dynamic = "force-dynamic";

interface DashboardPageProps {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function DashboardPage({ searchParams }: DashboardPageProps) {
    const params = await searchParams;

    // Read all filter values from URL search params
    const page = parseInt((params.page as string) || "1");
    const limit = parseInt((params.limit as string) || "20");
    const year = (params.year as string) || "2026";
    const month = (params.monthIndex as string) || undefined;
    const start = (params.startDate as string) || undefined;
    const end = (params.endDate as string) || undefined;
    const query = (params.q as string) || undefined;
    const loc = (params.location as string) || undefined;

    const filters: SaleFilters = {
        year: year !== "all_years" ? year : undefined,
        monthIndex: month !== "all" ? month : undefined,
        startDate: start,
        endDate: end,
        query,
        location: loc !== "all" ? loc : undefined,
    };

    const data = await getPaginatedSales(filters, page, limit);

    return (
        <div className="container mx-auto">
            <DashboardClient
                initialData={data}
                initialFilters={{
                    year: year,
                    monthIndex: params.monthIndex as string || "all",
                    startDate: start,
                    endDate: end,
                    searchQuery: query || "",
                    locationFilter: loc || "all",
                    currentPage: page,
                    itemsPerPage: limit,
                }}
            />
        </div>
    );
}