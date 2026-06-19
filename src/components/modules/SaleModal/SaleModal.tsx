import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Sale } from "@/types/sale";
import { DatePicker } from "@/components/ui/date-picker";
import { format, parseISO } from "date-fns";

interface SaleModalProps {
    isOpen: boolean;
    onOpenChange: (open: boolean) => void;
    editingSale: Sale | null;
    formData: {
        date: string;
        customerName: string;
        customerLocation: string;
        productName: string;
        quantity: number;
        buyPriceUnit: number;
        sellPriceUnit: number;
    };
    onInputChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    onDateChange: (date: string) => void;
    onSubmit: (e: React.FormEvent) => void;
}

export function SaleModal({
    isOpen,
    onOpenChange,
    editingSale,
    formData,
    onInputChange,
    onDateChange,
    onSubmit
}: SaleModalProps) {
    const handleDateChange = (date?: Date) => {
        if (date) {
            onDateChange(format(date, "yyyy-MM-dd"));
        }
    };
    return (
        <Dialog open={isOpen} onOpenChange={onOpenChange}>
            <DialogContent className="sm:max-w-[425px] md:max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>{editingSale ? "Edit Sale Record" : "Add New Sale"}</DialogTitle>
                    <DialogDescription>
                        {editingSale ? "Update the details of this sale here." : "Enter the details for the new shoe sale here."}
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={onSubmit} className="space-y-4 py-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2 flex flex-col">
                            <Label htmlFor="date">Date <span className="text-red-500">*</span></Label>
                            <DatePicker
                                date={formData.date ? parseISO(formData.date) : undefined}
                                setDate={handleDateChange}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="customerName">Customer Name <span className="text-red-500">*</span></Label>
                            <Input id="customerName" name="customerName" placeholder="Rahul Mir" required value={formData.customerName} onChange={onInputChange} />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="productName">Product Name <span className="text-red-500">*</span></Label>
                            <Input id="productName" name="productName" placeholder="Nike Air Force 1" required value={formData.productName} onChange={onInputChange} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="quantity">Quantity <span className="text-red-500">*</span></Label>
                            <Input type="number" id="quantity" name="quantity" min="1" required value={formData.quantity} onChange={onInputChange} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="buyPriceUnit">Buy Price / Unit (Tk)</Label>
                            <Input type="number" id="buyPriceUnit" name="buyPriceUnit" min="0" required value={formData.buyPriceUnit} onChange={onInputChange} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="sellPriceUnit">Sell Price / Unit (Tk)</Label>
                            <Input type="number" id="sellPriceUnit" name="sellPriceUnit" min="0" required value={formData.sellPriceUnit} onChange={onInputChange} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="customerLocation">Customer Location <span className="text-xs text-gray-400">(Optional)</span></Label>
                            <Input id="customerLocation" name="customerLocation" placeholder="Faridpur" value={formData.customerLocation} onChange={onInputChange} />
                        </div>
                    </div>
                    <DialogFooter className="mt-6">
                        <Button
                            type="button"
                            variant="outline"
                            className="cursor-pointer"
                            onClick={() => onOpenChange(false)}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            className="cursor-pointer"
                        >
                            {editingSale ? "Update Sale" : "Save Sale"}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
} 
