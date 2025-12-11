import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MOCK_SUPPLIERS } from "@/lib/mock-data";
import { Mail, Phone, Truck, Plus, MoreHorizontal } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function Suppliers() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold tracking-tight text-foreground">Suppliers</h2>
          <p className="text-muted-foreground mt-1">Manage vendor relationships and orders.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Add Supplier
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {MOCK_SUPPLIERS.map((supplier) => (
          <Card key={supplier.id} className="shadow-sm hover:shadow-md transition-all">
            <CardHeader className="flex flex-row items-start justify-between space-y-0 pb-2">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10 border border-border">
                  <AvatarFallback className="bg-primary/10 text-primary">{supplier.name.substring(0, 2).toUpperCase()}</AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle className="text-base font-semibold">{supplier.name}</CardTitle>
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
                  Active Orders: <span className="font-medium text-foreground">{supplier.activeOrders}</span>
                </div>
                <div className="text-xs text-muted-foreground flex items-center">
                  <Truck className="mr-1 h-3 w-3" /> Last: {supplier.lastDelivery}
                </div>
              </div>
            </CardContent>
            <CardFooter className="bg-muted/30 p-3">
              <Button variant="outline" className="w-full text-xs h-8">
                View Order History
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
