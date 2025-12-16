import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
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
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Search, Filter, MoreHorizontal, Edit, Trash2, Book } from "lucide-react";
import generatedImage from '@assets/generated_images/minimalist_elegant_book_cover_design_placeholder.png';
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { booksApi } from "@/lib/api";
import type { InsertBook } from "@shared/schema";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function Inventory() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [deleteBookId, setDeleteBookId] = useState<string | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: books = [], isLoading } = useQuery({
    queryKey: ["books", searchTerm],
    queryFn: () => booksApi.getAll(searchTerm || undefined),
  });

  const createMutation = useMutation({
    mutationFn: booksApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
      setIsAddDialogOpen(false);
      toast({ title: "Success", description: "Book added successfully" });
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: booksApi.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
      setDeleteBookId(null);
      toast({ title: "Success", description: "Book deleted successfully" });
    },
    onError: (error: Error) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    
    const newBook: InsertBook = {
      title: formData.get("title") as string,
      subtitle: formData.get("subtitle") as string || null,
      author: formData.get("author") as string,
      isbn: formData.get("isbn") as string,
      publisher: formData.get("publisher") as string,
      genre: formData.get("genre") as string,
      format: formData.get("format") as "Paperback" | "Hardcover" | "E-Book",
      purchasePrice: formData.get("purchasePrice") as string,
      mrp: formData.get("mrp") as string,
      sellingPrice: formData.get("sellingPrice") as string,
      pages: formData.get("pages") ? parseInt(formData.get("pages") as string) : null,
      language: formData.get("language") as string || "English",
      printYear: formData.get("printYear") ? parseInt(formData.get("printYear") as string) : null,
      stock: parseInt(formData.get("stock") as string) || 0,
      minStock: parseInt(formData.get("minStock") as string) || 10,
      coverUrl: null,
    };

    createMutation.mutate(newBook);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-serif font-bold tracking-tight text-foreground">Inventory</h2>
          <p className="text-muted-foreground mt-1">Manage your book collection, prices, and stock levels.</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90" data-testid="button-add-book">
              <Plus className="mr-2 h-4 w-4" /> Add Book
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
            <form onSubmit={handleSubmit}>
              <DialogHeader>
                <DialogTitle>Add New Book</DialogTitle>
                <DialogDescription>
                  Enter the details of the new book to add to your inventory.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Title *</Label>
                    <Input id="title" name="title" placeholder="Book Title" required data-testid="input-title" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subtitle">Subtitle</Label>
                    <Input id="subtitle" name="subtitle" placeholder="Subtitle" data-testid="input-subtitle" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="author">Author *</Label>
                    <Input id="author" name="author" placeholder="Author Name" required data-testid="input-author" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="isbn">ISBN *</Label>
                    <Input id="isbn" name="isbn" placeholder="978-..." required data-testid="input-isbn" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="publisher">Publisher *</Label>
                    <Input id="publisher" name="publisher" placeholder="Publisher" required data-testid="input-publisher" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="genre">Genre *</Label>
                    <Input id="genre" name="genre" placeholder="Fiction, Non-Fiction..." required data-testid="input-genre" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="format">Format *</Label>
                    <Select name="format" defaultValue="Paperback" required>
                      <SelectTrigger data-testid="select-format">
                        <SelectValue placeholder="Select" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Paperback">Paperback</SelectItem>
                        <SelectItem value="Hardcover">Hardcover</SelectItem>
                        <SelectItem value="E-Book">E-Book</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="language">Language</Label>
                    <Input id="language" name="language" placeholder="English" defaultValue="English" data-testid="input-language" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="printYear">Print Year</Label>
                    <Input id="printYear" name="printYear" type="number" placeholder="2024" data-testid="input-printYear" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="purchasePrice">Purchase ($) *</Label>
                    <Input id="purchasePrice" name="purchasePrice" type="number" step="0.01" placeholder="0.00" required data-testid="input-purchasePrice" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="mrp">MRP ($) *</Label>
                    <Input id="mrp" name="mrp" type="number" step="0.01" placeholder="0.00" required data-testid="input-mrp" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="sellingPrice">Selling ($) *</Label>
                    <Input id="sellingPrice" name="sellingPrice" type="number" step="0.01" placeholder="0.00" required data-testid="input-sellingPrice" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="stock">Initial Stock *</Label>
                    <Input id="stock" name="stock" type="number" placeholder="0" defaultValue="0" required data-testid="input-stock" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="minStock">Min Stock *</Label>
                    <Input id="minStock" name="minStock" type="number" placeholder="10" defaultValue="10" required data-testid="input-minStock" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="pages">Pages</Label>
                    <Input id="pages" name="pages" type="number" placeholder="0" data-testid="input-pages" />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" disabled={createMutation.isPending} data-testid="button-submit-book">
                  {createMutation.isPending ? "Saving..." : "Save Book"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-4 bg-card p-4 rounded-lg border shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search by title, author, or ISBN..." 
            className="pl-9 bg-background"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            data-testid="input-search"
          />
        </div>
        <Button variant="outline" className="shrink-0">
          <Filter className="mr-2 h-4 w-4" /> Filter
        </Button>
      </div>

      <div className="rounded-md border bg-card shadow-sm">
        {isLoading ? (
          <div className="p-8 space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        ) : books.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            <Book className="mx-auto h-12 w-12 mb-4 opacity-20" />
            <p>No books found. Add your first book to get started.</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">Cover</TableHead>
                <TableHead>Book Details</TableHead>
                <TableHead>ISBN</TableHead>
                <TableHead>Genre</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-center">Stock</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-[50px]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {books.map((book) => (
                <TableRow key={book.id} data-testid={`row-book-${book.id}`}>
                  <TableCell>
                    <div className="h-12 w-8 bg-muted rounded overflow-hidden shadow-sm">
                      <img src={generatedImage} alt="Cover" className="h-full w-full object-cover" />
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="font-medium text-foreground" data-testid={`text-book-title-${book.id}`}>{book.title}</div>
                    <div className="text-xs text-muted-foreground">{book.author}</div>
                  </TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground">{book.isbn}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="font-normal">
                      {book.genre}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right font-medium">${parseFloat(book.sellingPrice).toFixed(2)}</TableCell>
                  <TableCell className="text-center" data-testid={`text-book-stock-${book.id}`}>{book.stock}</TableCell>
                  <TableCell>
                    <Badge className={
                      book.status === "In Stock" 
                        ? "bg-accent/20 text-accent-foreground border-accent/30 hover:bg-accent/30" 
                        : book.status === "Low Stock"
                        ? "bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-200"
                        : "bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive/20"
                    } variant="outline">
                      {book.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0" data-testid={`button-menu-${book.id}`}>
                          <span className="sr-only">Open menu</span>
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>
                          <Edit className="mr-2 h-4 w-4" /> Edit Details
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem 
                          className="text-destructive"
                          onClick={() => setDeleteBookId(book.id)}
                          data-testid={`button-delete-${book.id}`}
                        >
                          <Trash2 className="mr-2 h-4 w-4" /> Delete Book
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>

      <AlertDialog open={!!deleteBookId} onOpenChange={() => setDeleteBookId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Book?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the book and all associated stock logs.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={() => deleteBookId && deleteMutation.mutate(deleteBookId)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
