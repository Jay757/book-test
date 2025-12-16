import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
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
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowDownRight, ArrowUpRight, Search } from "lucide-react";
import { stockApi, booksApi } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";
import type { InsertStockLog } from "@shared/schema";
import { Textarea } from "@/components/ui/textarea";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export default function Stock() {
  const [stockInBookId, setStockInBookId] = useState("");
  const [stockInBookSearch, setStockInBookSearch] = useState("");
  const [stockOutBookId, setStockOutBookId] = useState("");
  const [stockOutBookSearch, setStockOutBookSearch] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: books = [] } = useQuery({
    queryKey: ["books"],
    queryFn: () => booksApi.getAll(),
  });

  const { data: logs = [], isLoading: logsLoading } = useQuery({
    queryKey: ["stock-logs"],
    queryFn: () => stockApi.getLogs(),
  });

  const stockMovementMutation = useMutation({
    mutationFn: stockApi.recordMovement,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["stock-logs"] });
      queryClient.invalidateQueries({ queryKey: ["books"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
      toast({ title: "Success", description: "Stock movement recorded successfully" });
      setStockInBookId("");
      setStockOutBookId("");
      setStockInBookSearch("");
      setStockOutBookSearch("");
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const handleStockIn = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const log: InsertStockLog = {
      bookId: stockInBookId,
      supplierId: null,
      action: "Stock-In",
      quantity: parseInt(formData.get("quantity") as string),
      reason: formData.get("invoiceNumber") as string || "Stock In",
      invoiceNumber: formData.get("invoiceNumber") as string || null,
      userName: "Admin",
    };

    stockMovementMutation.mutate(log);
    (e.target as HTMLFormElement).reset();
  };

  const handleStockOut = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const log: InsertStockLog = {
      bookId: stockOutBookId,
      supplierId: null,
      action: "Stock-Out",
      quantity: parseInt(formData.get("quantity") as string),
      reason: formData.get("reason") as string,
      invoiceNumber: null,
      userName: "Admin",
    };

    stockMovementMutation.mutate(log);
    (e.target as HTMLFormElement).reset();
  };

  const filteredBooksStockIn = books.filter(book =>
    book.title.toLowerCase().includes(stockInBookSearch.toLowerCase()) ||
    book.isbn.includes(stockInBookSearch)
  );

  const filteredBooksStockOut = books.filter(book =>
    book.title.toLowerCase().includes(stockOutBookSearch.toLowerCase()) ||
    book.isbn.includes(stockOutBookSearch)
  );

  const selectedStockInBook = books.find(b => b.id === stockInBookId);
  const selectedStockOutBook = books.find(b => b.id === stockOutBookId);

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
          <CardContent>
            <form onSubmit={handleStockIn} className="space-y-4">
              <div className="space-y-2">
                <Label>Search Book *</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      role="combobox"
                      className="w-full justify-between"
                      data-testid="button-select-stockin-book"
                    >
                      {selectedStockInBook ? selectedStockInBook.title : "Select book..."}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0">
                    <Command>
                      <CommandInput 
                        placeholder="Search books..." 
                        value={stockInBookSearch}
                        onValueChange={setStockInBookSearch}
                      />
                      <CommandList>
                        <CommandEmpty>No book found.</CommandEmpty>
                        <CommandGroup>
                          {filteredBooksStockIn.slice(0, 10).map((book) => (
                            <CommandItem
                              key={book.id}
                              value={book.id}
                              onSelect={() => {
                                setStockInBookId(book.id);
                                setStockInBookSearch("");
                              }}
                            >
                              <div>
                                <div className="font-medium">{book.title}</div>
                                <div className="text-xs text-muted-foreground">{book.isbn}</div>
                              </div>
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="stockin-quantity">Quantity *</Label>
                  <Input 
                    id="stockin-quantity" 
                    name="quantity" 
                    type="number" 
                    min="1" 
                    placeholder="0" 
                    required 
                    data-testid="input-stockin-quantity"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="invoiceNumber">Invoice #</Label>
                  <Input 
                    id="invoiceNumber" 
                    name="invoiceNumber" 
                    placeholder="INV-..." 
                    data-testid="input-invoice-number"
                  />
                </div>
              </div>
              <Button 
                type="submit" 
                className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
                disabled={!stockInBookId || stockMovementMutation.isPending}
                data-testid="button-confirm-stockin"
              >
                {stockMovementMutation.isPending ? "Recording..." : "Confirm Stock In"}
              </Button>
            </form>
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
          <CardContent>
            <form onSubmit={handleStockOut} className="space-y-4">
              <div className="space-y-2">
                <Label>Search Book *</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      role="combobox"
                      className="w-full justify-between"
                      data-testid="button-select-stockout-book"
                    >
                      {selectedStockOutBook ? selectedStockOutBook.title : "Select book..."}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0">
                    <Command>
                      <CommandInput 
                        placeholder="Search books..." 
                        value={stockOutBookSearch}
                        onValueChange={setStockOutBookSearch}
                      />
                      <CommandList>
                        <CommandEmpty>No book found.</CommandEmpty>
                        <CommandGroup>
                          {filteredBooksStockOut.slice(0, 10).map((book) => (
                            <CommandItem
                              key={book.id}
                              value={book.id}
                              onSelect={() => {
                                setStockOutBookId(book.id);
                                setStockOutBookSearch("");
                              }}
                            >
                              <div>
                                <div className="font-medium">{book.title}</div>
                                <div className="text-xs text-muted-foreground">
                                  {book.isbn} - Stock: {book.stock}
                                </div>
                              </div>
                            </CommandItem>
                          ))}
                        </CommandGroup>
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="stockout-quantity">Quantity *</Label>
                  <Input 
                    id="stockout-quantity" 
                    name="quantity" 
                    type="number" 
                    min="1" 
                    placeholder="0" 
                    required 
                    data-testid="input-stockout-quantity"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reason">Reason *</Label>
                  <Input 
                    id="reason" 
                    name="reason" 
                    placeholder="Damaged, Lost..." 
                    required 
                    data-testid="input-stockout-reason"
                  />
                </div>
              </div>
              <Button 
                type="submit" 
                variant="destructive" 
                className="w-full"
                disabled={!stockOutBookId || stockMovementMutation.isPending}
                data-testid="button-confirm-stockout"
              >
                {stockMovementMutation.isPending ? "Recording..." : "Confirm Stock Out"}
              </Button>
            </form>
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
              {logsLoading ? (
                <div className="space-y-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Skeleton key={i} className="h-12 w-full" />
                  ))}
                </div>
              ) : logs.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No stock movements recorded yet
                </div>
              ) : (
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
                    {logs.map((log) => (
                      <TableRow key={log.id}>
                        <TableCell className="text-muted-foreground font-mono text-xs">
                          {format(new Date(log.createdAt), "MMM dd, yyyy HH:mm")}
                        </TableCell>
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
                        <TableCell>{log.userName}</TableCell>
                        <TableCell className="text-muted-foreground">{log.reason}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </TabsContent>
            <TabsContent value="in">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date/Time</TableHead>
                    <TableHead>Book Title</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Invoice #</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {logs.filter(l => l.action === "Stock-In").map((log) => (
                    <TableRow key={log.id}>
                      <TableCell className="text-muted-foreground font-mono text-xs">
                        {format(new Date(log.createdAt), "MMM dd, yyyy HH:mm")}
                      </TableCell>
                      <TableCell className="font-medium">{log.bookTitle}</TableCell>
                      <TableCell>{log.quantity}</TableCell>
                      <TableCell className="text-muted-foreground">{log.invoiceNumber || "-"}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
            <TabsContent value="out">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date/Time</TableHead>
                    <TableHead>Book Title</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Reason</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {logs.filter(l => l.action === "Stock-Out").map((log) => (
                    <TableRow key={log.id}>
                      <TableCell className="text-muted-foreground font-mono text-xs">
                        {format(new Date(log.createdAt), "MMM dd, yyyy HH:mm")}
                      </TableCell>
                      <TableCell className="font-medium">{log.bookTitle}</TableCell>
                      <TableCell>{log.quantity}</TableCell>
                      <TableCell className="text-muted-foreground">{log.reason}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
