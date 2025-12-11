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
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowDownRight, ArrowUpRight, Search } from "lucide-react";
import { MOCK_LOGS } from "@/lib/mock-data";

export default function Stock() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-serif font-bold tracking-tight text-foreground">Stock Management</h2>
        <p className="text-muted-foreground mt-1">Record incoming shipments and outgoing inventory.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <Card className="border-t-4 border-t-accent shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ArrowDownRight className="h-5 w-5 text-accent-foreground" />
              Stock In
            </CardTitle>
            <CardDescription>Add new inventory from suppliers</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Search Book</Label>
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Scan ISBN or search title..." className="pl-9" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Quantity</Label>
                <Input type="number" placeholder="0" />
              </div>
              <div className="space-y-2">
                <Label>Supplier Invoice #</Label>
                <Input placeholder="INV-..." />
              </div>
            </div>
            <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
              Confirm Stock In
            </Button>
          </CardContent>
        </Card>

        <Card className="border-t-4 border-t-destructive shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ArrowUpRight className="h-5 w-5 text-destructive" />
              Stock Out
            </CardTitle>
            <CardDescription>Remove damaged or lost inventory</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Search Book</Label>
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Scan ISBN or search title..." className="pl-9" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Quantity</Label>
                <Input type="number" placeholder="0" />
              </div>
              <div className="space-y-2">
                <Label>Reason</Label>
                <Input placeholder="Damaged, Lost, etc." />
              </div>
            </div>
            <Button variant="destructive" className="w-full">
              Confirm Stock Out
            </Button>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Movement History</CardTitle>
              <CardDescription>Complete log of all stock changes</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">Export CSV</Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="mb-4">
              <TabsTrigger value="all">All Movements</TabsTrigger>
              <TabsTrigger value="in">Stock In</TabsTrigger>
              <TabsTrigger value="out">Stock Out</TabsTrigger>
            </TabsList>
            <TabsContent value="all">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date/Time</TableHead>
                    <TableHead>Book Title</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Reason</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {MOCK_LOGS.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell className="text-muted-foreground font-mono text-xs">{log.date}</TableCell>
                      <TableCell className="font-medium">{log.bookTitle}</TableCell>
                      <TableCell>
                        <Badge variant="outline" className={
                          log.action === "Stock-In" 
                            ? "bg-accent/20 text-accent-foreground border-accent/30" 
                            : "bg-destructive/10 text-destructive border-destructive/20"
                        }>
                          {log.action}
                        </Badge>
                      </TableCell>
                      <TableCell>{log.quantity}</TableCell>
                      <TableCell>{log.user}</TableCell>
                      <TableCell className="text-muted-foreground">{log.reason}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
            {/* Other tabs would filter the data similarly */}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
