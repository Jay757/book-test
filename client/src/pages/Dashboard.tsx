import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Book, 
  AlertTriangle, 
  DollarSign, 
  Package,
  LogOut
} from "lucide-react";
import { MOCK_BOOKS, MOCK_LOGS } from "@/lib/mock-data";

export default function Dashboard() {
  const totalBooks = MOCK_BOOKS.length;
  const lowStockBooks = MOCK_BOOKS.filter(b => b.status === "Low Stock" || b.status === "Out of Stock").length;
  const totalStock = MOCK_BOOKS.reduce((acc, b) => acc + b.stock, 0);
  const totalValue = MOCK_BOOKS.reduce((acc, b) => acc + (b.price * b.stock), 0);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-serif font-bold tracking-tight text-foreground">Dashboard</h2>
        <p className="text-muted-foreground mt-1">Overview of your bookstore inventory and recent movements.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Titles</CardTitle>
            <Book className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalBooks}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Across {new Set(MOCK_BOOKS.map(b => b.genre)).size} genres
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-destructive shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{lowStockBooks}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Requires immediate attention
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-accent shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Inventory</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStock}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Physical units in store
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-chart-3 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inventory Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalValue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Based on retail price
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 shadow-sm">
          <CardHeader>
            <CardTitle>Recent Stock Movement</CardTitle>
            <CardDescription>Latest inventory changes and adjustments</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Book</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Qty</TableHead>
                  <TableHead className="text-right">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MOCK_LOGS.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="font-medium">{log.bookTitle}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className={
                        log.action === "Stock-In" 
                          ? "bg-accent/20 text-accent-foreground border-accent/30" 
                          : "bg-destructive/10 text-destructive border-destructive/20"
                      }>
                        {log.action === "Stock-In" ? <ArrowDownRight className="mr-1 h-3 w-3" /> : <ArrowUpRight className="mr-1 h-3 w-3" />}
                        {log.action}
                      </Badge>
                    </TableCell>
                    <TableCell>{log.quantity}</TableCell>
                    <TableCell className="text-right text-muted-foreground">{log.date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="col-span-3 shadow-sm">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and operations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full justify-start" size="lg">
              <Book className="mr-2 h-4 w-4" /> Add New Book
            </Button>
            <Button variant="outline" className="w-full justify-start" size="lg">
              <Package className="mr-2 h-4 w-4" /> Record Stock In
            </Button>
            <Button variant="outline" className="w-full justify-start" size="lg">
              <LogOut className="mr-2 h-4 w-4" /> Record Stock Out
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
