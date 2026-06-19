import { ChevronsLeft, ChevronsRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface SalesPaginationProps {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
    salesCount: number;
    onPageChange: (page: number) => void;
    onLimitChange: (limit: number) => void;
}

export function SalesPagination({
    currentPage,
    totalPages,
    totalItems,
    itemsPerPage,
    salesCount,
    onPageChange,
    onLimitChange
}: SalesPaginationProps) {
    return (
        <div className="px-4 pt-4 border-t flex items-center justify-between flex-wrap gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-4">
                <div>
                    Showing <span className="font-medium text-primary">{salesCount}</span> of <span className="font-medium text-primary">{totalItems}</span> results
                </div>
                <div className="flex items-center gap-2">
                    <span className="whitespace-nowrap">Per Page:</span>
                    <Select
                        value={itemsPerPage.toString()}
                        onValueChange={(val) => onLimitChange(parseInt(val))}
                    >
                        <SelectTrigger className="h-8 w-[70px]">
                            <SelectValue placeholder={itemsPerPage.toString()} />
                        </SelectTrigger>
                        <SelectContent position="popper" className="max-h-[250px]">
                            {[10, 20, 50, 100, 200].map((limit) => (
                                <SelectItem key={limit} value={limit.toString()}>{limit}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>
            <div className="flex items-center gap-2">
                <Button
                    variant="outline"
                    size="sm"
                    disabled={currentPage === 1}
                    onClick={() => onPageChange(currentPage - 1)}
                    className="h-9 text-primary"
                >
                    <ChevronsLeft />
                </Button>

                <div className="flex items-center gap-1 mx-2">
                    <span className="">Page</span>
                    <Select
                        value={currentPage.toString()}
                        onValueChange={(val) => onPageChange(parseInt(val))}
                    >
                        <SelectTrigger className="h-8 w-[70px]">
                            <SelectValue placeholder={currentPage.toString()} />
                        </SelectTrigger>
                        <SelectContent position="popper" className="max-h-[250px]">
                            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                <SelectItem key={page} value={page.toString()}>
                                    {page}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                    <span>of <span className="text-primary">{totalPages}</span></span>
                </div>

                <Button
                    variant="outline"
                    size="sm"
                    disabled={currentPage === totalPages}
                    onClick={() => onPageChange(currentPage + 1)}
                    className="h-9 text-primary"
                >
                    <ChevronsRight />
                </Button>
            </div>
        </div>
    );
} 
