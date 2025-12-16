import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import { suppliersApi, stockApi } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, Truck, Plus, MoreHorizontal, Users } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { InsertSupplier } from "@shared/schema";
import { format } from "date-fns";

export default function Suppliers() {
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: suppliers = [], isLoading } = useQuery({
    queryKey: ["suppliers"],
    queryFn: () => suppliersApi.getAll(),
  });

  const { data: logs = [] } = useQuery({
    queryKey: ["stock-logs"],
    queryFn: () => stockApi.getLogs(),
  });

  const createMutation = useMutation({
    mutationFn: suppliersApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["suppliers"] });
      setIsAddDialogOpen(false);
      toast({ title: "Success", description: "Supplier added successfully" });
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const newSupplier: InsertSupplier = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      phone: formData.get("phone") as string,
      address: formData.get("address") as string || null,
      gst: formData.get("gst") as string || null,
      contactPerson: formData.get("contactPerson") as string,
    };

    createMutation.mutate(newSupplier);
  };

  const getSupplierStats = (supplierId: string) => {
    const supplierLogs = logs.filter(log => log.supplierId === supplierId);
    const lastDelivery = supplierLogs.length > 0 
      ? format(new Date(supplierLogs[0].createdAt), "yyyy-MM-dd")
      : "Never";
    return {
      activeOrders: 0,
      lastDelivery,
    };
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold tracking-tight text-foreground">Suppliers</h2>
          <p className="text-muted-foreground mt-1">Manage vendor relationships and orders.</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-add-supplier">
              <Plus className="mr-2 h-4 w-4" /> Add Supplier
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle>Add New Supplier</DialogTitle>
                <DialogDescription>
                  Enter the supplier details to add to your vendor list.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Company Name *</Label>
                    <Input id="name" name="name" placeholder="Company Name" required data-testid="input-name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contactPerson">Contact Person *</Label>
                    <Input id="contactPerson" name="contactPerson" placeholder="John Doe" required data-testid="input-contactPerson" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input id="email" name="email" type="email" placeholder="email@company.com" required data-testid="input-email" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone *</Label>
                    <Input id="phone" name="phone" placeholder="+1 (555) 000-0000" required data-testid="input-phone" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" name="address" placeholder="Street, City, State, ZIP" data-testid="input-address" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="gst">GST Number</Label>
                  <Input id="gst" name="gst" placeholder="GST123456" data-testid="input-gst" />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" disabled={createMutation.isPending} data-testid="button-submit-supplier">
                  {createMutation.isPending ? "Saving..." : "Save Supplier"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="shadow-sm">
              <CardHeader>
                <Skeleton className="h-12 w-full" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-20 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : suppliers.length === 0 ? (
        <Card className="shadow-sm">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Users className="h-12 w-12 text-muted-foreground/20 mb-4" />
            <p className="text-muted-foreground">No suppliers added yet. Add your first supplier to get started.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {suppliers.map((supplier) => {
            const stats = getSupplierStats(supplier.id);
            return (
              <Card key={supplier.id} className="shadow-sm hover:shadow-md transition-all" data-testid={`card-supplier-${supplier.id}`}>
                <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border border-border">
                      <AvatarFallback className="bg-primary/10 text-primary">{supplier.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-base font-semibold" data-testid={`text-supplier-name-${supplier.id}`}>{supplier.name}</CardTitle>
                      <CardDescription className="text-xs">{supplier.contactPerson}</CardDescription>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="-mr-2 h-8 w-8 text-muted-foreground">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </CardHeader>
                <CardContent className="mt-4 space-y-3">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Mail className="mr-2 h-4 w-4" />
                    {supplier.email}
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Phone className="mr-2 h-4 w-4" />
                    {supplier.phone}
                  </div>
                  <div className="pt-2 flex items-center justify-between border-t border-border/50 mt-4">
                    <div className="text-xs text-muted-foreground">
                      Active Orders: <span className="font-medium text-foreground">{stats.activeOrders}</span>
                    </div>
                    <div className="text-xs text-muted-foreground flex items-center">
                      <Truck className="mr-1 h-3 w-3" /> Last: {stats.lastDelivery}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/30 p-3">
                  <Button variant="outline" className="w-full text-xs h-8">
                    View Order History
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
