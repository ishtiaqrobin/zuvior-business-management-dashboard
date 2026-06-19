import { format } from "date-fns";
import { Search, Calendar as CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

interface SalesFiltersProps {
    searchQuery: string;
    onSearchChange: (query: string) => void;
    locationFilter: string;
    onLocationChange: (location: string) => void;
    locations: string[];
    filterYear: string;
    onYearChange: (year: string) => void;
    filterMonthSelect: string;
    onMonthChange: (month: string) => void;
    startDate: Date | undefined;
    onStartDateChange: (date: Date | undefined) => void;
    endDate: Date | undefined;
    onEndDateChange: (date: Date | undefined) => void;
    onReset: () => void;
}

export function SalesFilters({
    searchQuery,
    onSearchChange,
    locationFilter,
    onLocationChange,
    locations,
    filterYear,
    onYearChange,
    filterMonthSelect,
    onMonthChange,
    startDate,
    onStartDateChange,
    endDate,
    onEndDateChange,
    onReset
}: SalesFiltersProps) {
    return (
        <div className="flex flex-wrap items-end gap-3">
            <div className="space-y-1">
                <Label className="text-xs">Search</Label>
                <div className="relative">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Customer or Product..."
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        className="h-9 w-[250px] pl-8"
                    />
                </div>
            </div>
            <div className="space-y-1">
                <Label className="text-xs">Location</Label>
                <Select
                    value={locationFilter}
                    onValueChange={onLocationChange}
                >
                    <SelectTrigger className="h-9 w-[150px]">
                        <SelectValue placeholder="All Locations" />
                    </SelectTrigger>
                    <SelectContent position="popper" className="max-h-[250px]">
                        <SelectItem value="all">All Locations</SelectItem>
                        {locations.map((loc) => (
                            <SelectItem key={loc} value={loc}>{loc}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-1">
                <Label className="text-xs">Year</Label>
                <Select value={filterYear} onValueChange={onYearChange}>
                    <SelectTrigger className="h-9 w-[100px]">
                        <SelectValue placeholder="Year" />
                    </SelectTrigger>
                    <SelectContent position="popper" className="max-h-[250px]">
                        <SelectItem value="all_years">All Years</SelectItem>
                        <SelectItem value="2025">2025</SelectItem>
                        <SelectItem value="2026">2026</SelectItem>
                        <SelectItem value="2027">2027</SelectItem>
                        <SelectItem value="2028">2028</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-1">
                <Label className="text-xs">Month</Label>
                <Select value={filterMonthSelect} onValueChange={onMonthChange}>
                    <SelectTrigger className="h-9 w-[130px]">
                        <SelectValue placeholder="Month" />
                    </SelectTrigger>
                    <SelectContent position="popper" className="max-h-[250px]">
                        <SelectItem value="all">All Months</SelectItem>
                        {[
                            "January", "February", "March", "April", "May", "June",
                            "July", "August", "September", "October", "November", "December"
                        ].map((m, i) => (
                            <SelectItem key={m} value={(i + 1).toString()}>{m}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
            <div className="space-y-1">
                <Label className="text-xs">Start Date</Label>
                <Popover>
                    <PopoverTrigger asChild>
                        <Button variant="outline" size="sm" className="h-9 w-[140px] justify-start px-2 font-normal">
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {startDate ? format(startDate, "PP") : <span>Start Date</span>}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                            mode="single"
                            selected={startDate}
                            onSelect={onStartDateChange}
                            initialFocus
                        />
                    </PopoverContent>
                </Popover>
            </div>
            <div className="space-y-1">
                <Label className="text-xs">End Date</Label>
                <Popover>
                    <PopoverTrigger asChild>
                        <Button variant="outline" size="sm" className="h-9 w-[140px] justify-start px-2 font-normal">
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {endDate ? format(endDate, "PP") : <span>End Date</span>}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                            mode="single"
                            selected={endDate}
                            onSelect={onEndDateChange}
                            initialFocus
                        />
                    </PopoverContent>
                </Popover>
            </div>
            <Button
                variant="outline"
                size="sm"
                onClick={onReset} className="h-9 cursor-pointer"
            >
                Reset
            </Button>
        </div>
    );
} 
