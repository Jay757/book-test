import { useQuery } from "@tanstack/react-query";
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
import { Skeleton } from "@/components/ui/skeleton";
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Book, 
  AlertTriangle, 
  DollarSign, 
  Package,
  LogOut
} from "lucide-react";
import { dashboardApi, stockApi } from "@/lib/api";
import { format } from "date-fns";

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ["dashboard-stats"],
    queryFn: () => dashboardApi.getStats(),
  });

  const { data: recentLogs = [], isLoading: logsLoading } = useQuery({
    queryKey: ["stock-logs"],
    queryFn: () => stockApi.getLogs(),
  });

  const recentLogsLimited = recentLogs.slice(0, 5);

  if (statsLoading) {
    return (
      <div className="space-y-8">
        <div>
          <h2 className="text-3xl font-serif font-bold tracking-tight text-foreground">Dashboard</h2>
          <p className="text-muted-foreground mt-1">Overview of your bookstore inventory and recent movements.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-4 w-24" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-16" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-serif font-bold tracking-tight text-foreground" data-testid="text-dashboard-title">Dashboard</h2>
        <p className="text-muted-foreground mt-1">Overview of your bookstore inventory and recent movements.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Titles</CardTitle>
            <Book className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold" data-testid="text-total-books">{stats?.totalBooks || 0}</div>
            <p className="text-xs text-muted-foreground mt-1">
              Unique titles in inventory
            </p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-destructive shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Low Stock Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive" data-testid="text-low-stock">{stats?.lowStockBooks || 0}</div>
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
            <div className="text-2xl font-bold" data-testid="text-total-stock">{stats?.totalStock || 0}</div>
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
            <div className="text-2xl font-bold" data-testid="text-total-value">${parseFloat(stats?.totalValue || "0").toLocaleString()}</div>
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
            {logsLoading ? (
              <div className="space-y-2">
                {[1, 2, 3].map((i) => <Skeleton key={i} className="h-12 w-full" />)}
              </div>
            ) : recentLogsLimited.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No stock movements recorded yet
              </div>
            ) : (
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
                  {recentLogsLimited.map((log) => (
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
                      <TableCell className="text-right text-muted-foreground text-xs">
                        {format(new Date(log.createdAt), "MMM dd, HH:mm")}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        <Card className="col-span-3 shadow-sm">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and operations</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button className="w-full justify-start" size="lg" data-testid="button-add-book">
              <Book className="mr-2 h-4 w-4" /> Add New Book
            </Button>
            <Button variant="outline" className="w-full justify-start" size="lg" data-testid="button-stock-in">
              <Package className="mr-2 h-4 w-4" /> Record Stock In
            </Button>
            <Button variant="outline" className="w-full justify-start" size="lg" data-testid="button-stock-out">
              <LogOut className="mr-2 h-4 w-4" /> Record Stock Out
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
