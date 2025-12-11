export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  publisher: string;
  genre: string;
  format: "Paperback" | "Hardcover" | "E-Book";
  price: number;
  stock: number;
  minStock: number;
  status: "In Stock" | "Low Stock" | "Out of Stock";
  lastUpdated: string;
  coverUrl?: string;
}

export interface StockLog {
  id: string;
  bookId: string;
  bookTitle: string;
  action: "Stock-In" | "Stock-Out" | "Adjustment";
  quantity: number;
  date: string;
  user: string;
  reason: string;
}

export interface Supplier {
  id: string;
  name: string;
  email: string;
  phone: string;
  contactPerson: string;
  activeOrders: number;
  lastDelivery: string;
}

export const MOCK_BOOKS: Book[] = [
  {
    id: "B001",
    title: "The Design of Everyday Things",
    author: "Don Norman",
    isbn: "978-0465050659",
    publisher: "Basic Books",
    genre: "Design",
    format: "Paperback",
    price: 18.99,
    stock: 45,
    minStock: 10,
    status: "In Stock",
    lastUpdated: "2024-03-10",
  },
  {
    id: "B002",
    title: "Clean Code",
    author: "Robert C. Martin",
    isbn: "978-0132350884",
    publisher: "Prentice Hall",
    genre: "Technology",
    format: "Paperback",
    price: 42.00,
    stock: 8,
    minStock: 15,
    status: "Low Stock",
    lastUpdated: "2024-03-12",
  },
  {
    id: "B003",
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    isbn: "978-0374533557",
    publisher: "Farrar, Straus and Giroux",
    genre: "Psychology",
    format: "Hardcover",
    price: 24.50,
    stock: 0,
    minStock: 5,
    status: "Out of Stock",
    lastUpdated: "2024-03-01",
  },
  {
    id: "B004",
    title: "Dune",
    author: "Frank Herbert",
    isbn: "978-0441013593",
    publisher: "Ace",
    genre: "Sci-Fi",
    format: "Paperback",
    price: 12.99,
    stock: 120,
    minStock: 20,
    status: "In Stock",
    lastUpdated: "2024-03-14",
  },
  {
    id: "B005",
    title: "Atomic Habits",
    author: "James Clear",
    isbn: "978-0735211292",
    publisher: "Avery",
    genre: "Self-Help",
    format: "Hardcover",
    price: 27.00,
    stock: 15,
    minStock: 20,
    status: "Low Stock",
    lastUpdated: "2024-03-13",
  },
];

export const MOCK_LOGS: StockLog[] = [
  {
    id: "L001",
    bookId: "B001",
    bookTitle: "The Design of Everyday Things",
    action: "Stock-In",
    quantity: 50,
    date: "2024-03-10 10:30 AM",
    user: "Admin",
    reason: "New Shipment",
  },
  {
    id: "L002",
    bookId: "B002",
    bookTitle: "Clean Code",
    action: "Stock-Out",
    quantity: 5,
    date: "2024-03-12 02:15 PM",
    user: "Staff",
    reason: "Damaged",
  },
  {
    id: "L003",
    bookId: "B004",
    bookTitle: "Dune",
    action: "Stock-In",
    quantity: 100,
    date: "2024-03-14 09:00 AM",
    user: "Admin",
    reason: "Restock",
  },
];

export const MOCK_SUPPLIERS: Supplier[] = [
  {
    id: "S001",
    name: "Penguin Random House",
    email: "orders@penguinrandomhouse.com",
    phone: "+1 (212) 782-9000",
    contactPerson: "Sarah Jenkins",
    activeOrders: 2,
    lastDelivery: "2024-03-10",
  },
  {
    id: "S002",
    name: "HarperCollins",
    email: "sales@harpercollins.com",
    phone: "+1 (212) 207-7000",
    contactPerson: "Mike Ross",
    activeOrders: 0,
    lastDelivery: "2024-02-28",
  },
  {
    id: "S003",
    name: "Ingram Content Group",
    email: "support@ingramcontent.com",
    phone: "+1 (615) 793-5000",
    contactPerson: "Distribution Team",
    activeOrders: 5,
    lastDelivery: "2024-03-14",
  },
];
