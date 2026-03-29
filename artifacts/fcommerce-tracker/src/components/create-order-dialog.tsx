import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Loader2 } from "lucide-react";
import { useOrderMutations } from "@/hooks/use-orders";

const orderSchema = z.object({
  customerName: z.string().min(1, "Customer name is required"),
  phone: z.string().min(1, "Phone is required"),
  productName: z.string().min(1, "Product name is required"),
  quantity: z.coerce.number().min(1, "Must be at least 1"),
  unitPrice: z.coerce.number().min(0, "Cannot be negative"),
  paymentMethod: z.enum(["bKash", "Nagad", "COD", "Bank Transfer"]),
  paymentStatus: z.enum(["Pending", "Paid"]),
  paymentRef: z.string().optional(),
  sourceChannel: z.enum(["Messenger", "Facebook Page", "WhatsApp", "Instagram", "Phone Call"]),
  address: z.string().optional(),
  notes: z.string().optional(),
});

type OrderFormValues = z.infer<typeof orderSchema>;

export function CreateOrderDialog() {
  const [open, setOpen] = useState(false);
  const { createOrder, isCreating } = useOrderMutations();

  const { register, handleSubmit, watch, reset, formState: { errors } } = useForm<OrderFormValues>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      quantity: 1,
      unitPrice: 0,
      paymentMethod: "COD",
      paymentStatus: "Pending",
      sourceChannel: "Messenger",
    }
  });

  const quantity = watch("quantity") || 0;
  const unitPrice = watch("unitPrice") || 0;
  const total = quantity * unitPrice;

  const onSubmit = (data: OrderFormValues) => {
    createOrder(data, {
      onSuccess: () => {
        setOpen(false);
        reset();
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 rounded-xl px-6">
          <Plus className="mr-2 h-4 w-4" /> New Order
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto rounded-2xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-display">Create New Order</DialogTitle>
        </DialogHeader>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 py-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Customer Name</label>
              <Input {...register("customerName")} placeholder="John Doe" className="rounded-xl" />
              {errors.customerName && <p className="text-destructive text-xs">{errors.customerName.message}</p>}
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Phone</label>
              <Input {...register("phone")} placeholder="01XXXXXXXXX" className="rounded-xl" />
              {errors.phone && <p className="text-destructive text-xs">{errors.phone.message}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Product Name</label>
            <Input {...register("productName")} placeholder="Premium Quality T-Shirt" className="rounded-xl" />
            {errors.productName && <p className="text-destructive text-xs">{errors.productName.message}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Quantity</label>
              <Input type="number" {...register("quantity")} className="rounded-xl" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Unit Price (৳)</label>
              <Input type="number" step="0.01" {...register("unitPrice")} className="rounded-xl" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Total (৳)</label>
              <div className="px-4 py-2.5 bg-muted rounded-xl border border-border font-semibold text-foreground">
                {total.toFixed(2)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Payment Method</label>
              <select 
                {...register("paymentMethod")} 
                className="w-full flex h-10 w-full items-center justify-between rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="bKash">bKash</option>
                <option value="Nagad">Nagad</option>
                <option value="COD">Cash on Delivery</option>
                <option value="Bank Transfer">Bank Transfer</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Payment Status</label>
              <select 
                {...register("paymentStatus")} 
                className="w-full flex h-10 w-full items-center justify-between rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="Pending">Pending</option>
                <option value="Paid">Paid</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Transaction Ref</label>
              <Input {...register("paymentRef")} placeholder="Optional TrxID" className="rounded-xl" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Source Channel</label>
              <select 
                {...register("sourceChannel")} 
                className="w-full flex h-10 w-full items-center justify-between rounded-xl border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <option value="Messenger">Messenger</option>
                <option value="Facebook Page">Facebook Page</option>
                <option value="WhatsApp">WhatsApp</option>
                <option value="Instagram">Instagram</option>
                <option value="Phone Call">Phone Call</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Delivery Address</label>
            <Textarea {...register("address")} placeholder="Full delivery address" className="rounded-xl resize-none h-20" />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Notes</label>
            <Textarea {...register("notes")} placeholder="Special instructions" className="rounded-xl resize-none h-20" />
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => setOpen(false)} className="rounded-xl">
              Cancel
            </Button>
            <Button type="submit" disabled={isCreating} className="rounded-xl px-8 bg-primary hover:bg-primary/90">
              {isCreating ? <Loader2 className="h-4 w-4 animate-spin" /> : "Save Order"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
