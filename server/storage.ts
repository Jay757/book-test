import { drizzle } from "drizzle-orm/node-postgres";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
dotenv.config();
import { Pool } from "pg";
import { eq, desc, sql, and, gte, lte } from "drizzle-orm";
import { 
  type User, 
  type InsertUser, 
  type Book, 
  type InsertBook,
  type Supplier,
  type InsertSupplier,
  type StockLog,
  type InsertStockLog,
  users,
  books,
  suppliers,
  stockLogs,
} from "@shared/schema";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false,
  },
});
const db = drizzle(pool);

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  getBooks(): Promise<Book[]>;
  getBook(id: string): Promise<Book | undefined>;
  searchBooks(query: string): Promise<Book[]>;
  createBook(book: InsertBook): Promise<Book>;
  updateBook(id: string, book: Partial<InsertBook>): Promise<Book | undefined>;
  deleteBook(id: string): Promise<boolean>;

  getSuppliers(): Promise<Supplier[]>;
  getSupplier(id: string): Promise<Supplier | undefined>;
  createSupplier(supplier: InsertSupplier): Promise<Supplier>;
  updateSupplier(id: string, supplier: Partial<InsertSupplier>): Promise<Supplier | undefined>;
  deleteSupplier(id: string): Promise<boolean>;

  recordStockMovement(log: InsertStockLog): Promise<StockLog>;
  getStockLogs(bookId?: string): Promise<Array<StockLog & { bookTitle: string; bookAuthor: string }>>;
  
  getDashboardStats(): Promise<{
    totalBooks: number;
    lowStockBooks: number;
    totalStock: number;
    totalValue: string;
  }>;
}

export class DbStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values(insertUser).returning();
    return result[0];
  }

  async getBooks(): Promise<Book[]> {
    return await db.select().from(books).orderBy(desc(books.createdAt));
  }

  async getBook(id: string): Promise<Book | undefined> {
    const result = await db.select().from(books).where(eq(books.id, id)).limit(1);
    return result[0];
  }

  async searchBooks(query: string): Promise<Book[]> {
    const searchTerm = `%${query.toLowerCase()}%`;
    return await db
      .select()
      .from(books)
      .where(
        sql`LOWER(${books.title}) LIKE ${searchTerm} 
            OR LOWER(${books.author}) LIKE ${searchTerm} 
            OR LOWER(${books.isbn}) LIKE ${searchTerm}`
      );
  }

  async createBook(book: InsertBook): Promise<Book> {
    const stock = book.stock ?? 0;
    const minStock = book.minStock ?? 10;
    const status = stock > minStock 
      ? "In Stock" 
      : stock > 0 
      ? "Low Stock" 
      : "Out of Stock";

    const result = await db
      .insert(books)
      .values({ ...book, stock, minStock, status })
      .returning();
    return result[0];
  }

  async updateBook(id: string, book: Partial<InsertBook>): Promise<Book | undefined> {
    let updateData: any = { ...book, updatedAt: new Date() };
    
    if (book.stock !== undefined || book.minStock !== undefined) {
      const currentBook = await this.getBook(id);
      if (currentBook) {
        const newStock = book.stock !== undefined ? book.stock : currentBook.stock;
        const newMinStock = book.minStock !== undefined ? book.minStock : currentBook.minStock;
        updateData.status = newStock > newMinStock 
          ? "In Stock" 
          : newStock > 0 
          ? "Low Stock" 
          : "Out of Stock";
      }
    }

    const result = await db
      .update(books)
      .set(updateData)
      .where(eq(books.id, id))
      .returning();
    return result[0];
  }

  async deleteBook(id: string): Promise<boolean> {
    const result = await db.delete(books).where(eq(books.id, id)).returning();
    return result.length > 0;
  }

  async getSuppliers(): Promise<Supplier[]> {
    return await db.select().from(suppliers).orderBy(desc(suppliers.createdAt));
  }

  async getSupplier(id: string): Promise<Supplier | undefined> {
    const result = await db.select().from(suppliers).where(eq(suppliers.id, id)).limit(1);
    return result[0];
  }

  async createSupplier(supplier: InsertSupplier): Promise<Supplier> {
    const result = await db.insert(suppliers).values(supplier).returning();
    return result[0];
  }

  async updateSupplier(id: string, supplier: Partial<InsertSupplier>): Promise<Supplier | undefined> {
    const result = await db
      .update(suppliers)
      .set({ ...supplier, updatedAt: new Date() })
      .where(eq(suppliers.id, id))
      .returning();
    return result[0];
  }

  async deleteSupplier(id: string): Promise<boolean> {
    const result = await db.delete(suppliers).where(eq(suppliers.id, id)).returning();
    return result.length > 0;
  }

  async recordStockMovement(log: InsertStockLog): Promise<StockLog> {
    const book = await this.getBook(log.bookId);
    if (!book) {
      throw new Error("Book not found");
    }

    const previousStock = book.stock;
    let newStock = previousStock;

    if (log.action === "Stock-In") {
      newStock = previousStock + log.quantity;
    } else if (log.action === "Stock-Out") {
      newStock = previousStock - log.quantity;
      if (newStock < 0) {
        throw new Error("Insufficient stock");
      }
    } else {
      newStock = log.quantity;
    }

    const [stockLog] = await db
      .insert(stockLogs)
      .values({
        ...log,
        previousStock,
        newStock,
      })
      .returning();

    await this.updateBook(log.bookId, { stock: newStock });

    return stockLog;
  }

  async getStockLogs(bookId?: string): Promise<Array<StockLog & { bookTitle: string; bookAuthor: string }>> {
    const query = db
      .select({
        id: stockLogs.id,
        bookId: stockLogs.bookId,
        supplierId: stockLogs.supplierId,
        action: stockLogs.action,
        quantity: stockLogs.quantity,
        previousStock: stockLogs.previousStock,
        newStock: stockLogs.newStock,
        reason: stockLogs.reason,
        invoiceNumber: stockLogs.invoiceNumber,
        userName: stockLogs.userName,
        createdAt: stockLogs.createdAt,
        bookTitle: books.title,
        bookAuthor: books.author,
      })
      .from(stockLogs)
      .innerJoin(books, eq(stockLogs.bookId, books.id))
      .orderBy(desc(stockLogs.createdAt));

    if (bookId) {
      return await query.where(eq(stockLogs.bookId, bookId));
    }
    
    return await query;
  }

  async getDashboardStats(): Promise<{
    totalBooks: number;
    lowStockBooks: number;
    totalStock: number;
    totalValue: string;
  }> {
    const allBooks = await this.getBooks();
    
    const totalBooks = allBooks.length;
    const lowStockBooks = allBooks.filter(
      b => b.status === "Low Stock" || b.status === "Out of Stock"
    ).length;
    const totalStock = allBooks.reduce((sum, b) => sum + b.stock, 0);
    const totalValue = allBooks.reduce(
      (sum, b) => sum + (parseFloat(b.sellingPrice) * b.stock), 
      0
    ).toFixed(2);

    return {
      totalBooks,
      lowStockBooks,
      totalStock,
      totalValue,
    };
  }
}

export const storage = new DbStorage();
