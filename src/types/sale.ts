export interface Sale {
  id: string;
  date: string;
  customerName: string;
  customerLocation: string;
  productName: string;
  quantity: number;
  buyPriceUnit: number;
  sellPriceUnit: number;
  totalBuy: number;
  totalSell: number;
  profitOrLoss: number;
  createdAt: number;
}

export interface SaleFilters {
  year?: string;
  monthIndex?: string; // "1" – "12"
  startDate?: string;
  endDate?: string;
  query?: string;
  location?: string;
}

export interface SaleTotals {
  totalSell: number;
  totalBuy: number;
  totalProfit: number;
  totalQuantity: number;
}

export interface PaginatedSalesResult {
  sales: Sale[];
  totals: SaleTotals;
  locations: string[];
  pagination: {
    totalItems: number;
    totalPages: number;
    currentPage: number;
    limit: number;
  };
}

export interface SaleFormData {
  date: string;
  customerName: string;
  customerLocation?: string;
  productName: string;
  quantity: number | string;
  buyPriceUnit: number | string;
  sellPriceUnit: number | string;
}

export interface MonthlyChartData {
  month: string;
  totalSale: number;
  profitOrLoss: number;
  sortKey: number;
}

export interface FormData {
  date: string;
  customerName: string;
  customerLocation: string;
  productName: string;
  quantity: number;
  buyPriceUnit: number;
  sellPriceUnit: number;
}

export interface InitialFilters {
  year: string;
  monthIndex: string;
  startDate?: string;
  endDate?: string;
  searchQuery: string;
  locationFilter: string;
  currentPage: number;
  itemsPerPage: number;
}

export interface DashboardClientProps {
  initialData: PaginatedSalesResult;
  initialFilters: InitialFilters;
}
