import type { Book, InsertBook, Supplier, InsertSupplier, StockLog, InsertStockLog } from "@shared/schema";

const API_BASE = "/api";

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: response.statusText }));
    throw new Error(error.error || "An error occurred");
  }
  if (response.status === 204) {
    return null as T;
  }
  return response.json();
}

export const booksApi = {
  getAll: async (search?: string): Promise<Book[]> => {
    const url = search ? `${API_BASE}/books?search=${encodeURIComponent(search)}` : `${API_BASE}/books`;
    const response = await fetch(url);
    return handleResponse(response);
  },

  getById: async (id: string): Promise<Book> => {
    const response = await fetch(`${API_BASE}/books/${id}`);
    return handleResponse(response);
  },

  create: async (book: InsertBook): Promise<Book> => {
    const response = await fetch(`${API_BASE}/books`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(book),
    });
    return handleResponse(response);
  },

  update: async (id: string, book: Partial<InsertBook>): Promise<Book> => {
    const response = await fetch(`${API_BASE}/books/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(book),
    });
    return handleResponse(response);
  },

  delete: async (id: string): Promise<void> => {
    const response = await fetch(`${API_BASE}/books/${id}`, {
      method: "DELETE",
    });
    return handleResponse(response);
  },
};

export const suppliersApi = {
  getAll: async (): Promise<Supplier[]> => {
    const response = await fetch(`${API_BASE}/suppliers`);
    return handleResponse(response);
  },

  getById: async (id: string): Promise<Supplier> => {
    const response = await fetch(`${API_BASE}/suppliers/${id}`);
    return handleResponse(response);
  },

  create: async (supplier: InsertSupplier): Promise<Supplier> => {
    const response = await fetch(`${API_BASE}/suppliers`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(supplier),
    });
    return handleResponse(response);
  },

  update: async (id: string, supplier: Partial<InsertSupplier>): Promise<Supplier> => {
    const response = await fetch(`${API_BASE}/suppliers/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(supplier),
    });
    return handleResponse(response);
  },

  delete: async (id: string): Promise<void> => {
    const response = await fetch(`${API_BASE}/suppliers/${id}`, {
      method: "DELETE",
    });
    return handleResponse(response);
  },
};

export const stockApi = {
  recordMovement: async (log: InsertStockLog): Promise<StockLog> => {
    const response = await fetch(`${API_BASE}/stock/movement`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(log),
    });
    return handleResponse(response);
  },

  getLogs: async (bookId?: string): Promise<Array<StockLog & { bookTitle: string; bookAuthor: string }>> => {
    const url = bookId ? `${API_BASE}/stock/logs?bookId=${bookId}` : `${API_BASE}/stock/logs`;
    const response = await fetch(url);
    return handleResponse(response);
  },
};

export const dashboardApi = {
  getStats: async (): Promise<{
    totalBooks: number;
    lowStockBooks: number;
    totalStock: number;
    totalValue: string;
  }> => {
    const response = await fetch(`${API_BASE}/dashboard/stats`);
    return handleResponse(response);
  },
};
