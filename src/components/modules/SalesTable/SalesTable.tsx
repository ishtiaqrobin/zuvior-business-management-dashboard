import { SquarePen, Trash2 } from "lucide-react";
import { Sale } from "@/types/sale";
import { Button } from "@/components/ui/button";
import {
    Table,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
    TableBody
} from "@/components/ui/table";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface SalesTableProps {
    sales: Sale[];
    onEdit: (sale: Sale) => void;
    onDelete: (id: string) => void;
}

export function SalesTable({ sales, onEdit, onDelete }: SalesTableProps) {
    return (
        <div className="overflow-x-auto">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Customer</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Product</TableHead>
                        <TableHead className="text-right">Qty</TableHead>
                        <TableHead className="text-right">Buy/U</TableHead>
                        <TableHead className="text-right">Sell/U</TableHead>
                        <TableHead className="text-right">Total Buy</TableHead>
                        <TableHead className="text-right">Total Sell</TableHead>
                        <TableHead className="text-right">Profit/Loss</TableHead>
                        <TableHead className="text-center">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {sales.map((sale) => (
                        <TableRow key={sale.id}>
                            <TableCell className="font-medium">{sale.date}</TableCell>
                            <TableCell>{sale.customerName}</TableCell>
                            <TableCell>{sale.customerLocation || "-----"}</TableCell>
                            <TableCell>{sale.productName}</TableCell>
                            <TableCell className="text-right">{sale.quantity}</TableCell>
                            <TableCell className="text-right">Tk {sale.buyPriceUnit}</TableCell>
                            <TableCell className="text-right">Tk {sale.sellPriceUnit}</TableCell>
                            <TableCell className="text-right">Tk {sale.totalBuy}</TableCell>
                            <TableCell className="text-right font-medium">Tk {sale.totalSell}</TableCell>
                            <TableCell className={`text-right font-medium ${sale.profitOrLoss >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {sale.profitOrLoss >= 0 ? '+' : ''}{sale.profitOrLoss}
                            </TableCell>
                            <TableCell className="text-center">
                                <div className="flex justify-center gap-2">
                                    <Button variant="ghost" size="icon" className="bg-primary/10 hover:bg-primary/20 dark:hover:bg-primary/20 dark:bg-primary/10 text-primary cursor-pointer" onClick={() => onEdit(sale)}>
                                        <SquarePen className="h-4 w-4 text-primary" />
                                    </Button>

                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button variant="ghost" size="icon" className="bg-red-400 hover:bg-red-500 dark:bg-red-400 dark:hover:bg-red-500 text-white dark:text-primary cursor-pointer">
                                                <Trash2 className="h-4 w-4 text-white dark:text-primary" />
                                            </Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    This action cannot be undone. This will permanently delete the sale record for <span className="font-semibold">{sale.customerName}</span>.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={() => onDelete(sale.id)} className="bg-red-500 hover:bg-red-600 focus:ring-red-500">
                                                    Delete
                                                </AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </div>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
} 
