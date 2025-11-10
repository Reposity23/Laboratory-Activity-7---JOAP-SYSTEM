import { z } from "zod";

export const insertUserSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email format"),
  mobileNumber: z.string().regex(/^\d{11}$/, "Mobile number must be exactly 11 digits"),
  username: z.string().min(1, "Username is required"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string().min(1, "Please confirm your password"),
  access: z.enum(["admin", "employee"], { errorMap: () => ({ message: "Access level is required" }) }),
  securityQuestion: z.string().min(1, "Security question is required"),
  securityAnswer: z.string().min(1, "Security answer is required"),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

export type InsertUser = z.infer<typeof insertUserSchema>;

export interface User {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
  mobileNumber: string;
  username: string;
  password: string;
  access: "admin" | "employee";
  securityQuestion: string;
  securityAnswer: string;
  createdAt: Date;
}

export const insertInventoryItemSchema = z.object({
  itemName: z.string().min(1, "Item name is required"),
  itemID: z.string().min(1, "Item ID is required"),
  itemPrice: z.number().positive("Item price must be greater than 0"),
  itemQuantity: z.number().int().positive("Item quantity must be greater than 0"),
  category: z.string().optional(),
  supplierID: z.string().min(1, "Supplier ID is required"),
  supplierName: z.string().optional(),
  supplierContacts: z.string().optional(),
  reorderLevel: z.number().int().nonnegative("Reorder level must be 0 or greater").optional(),
  description: z.string().optional(),
});

export type InsertInventoryItem = z.infer<typeof insertInventoryItemSchema>;

export interface InventoryItem {
  _id: string;
  itemName: string;
  itemID: string;
  itemPrice: number;
  itemQuantity: number;
  category?: string;
  supplierID: string;
  supplierName?: string;
  supplierContacts?: string;
  reorderLevel?: number;
  description?: string;
  createdAt: Date;
}

export interface Supplier {
  _id: string;
  supplierID: string;
  supplierName?: string;
  supplierContacts?: string;
  createdAt: Date;
}

export const loginSchema = z.object({
  role: z.enum(["admin", "employee"], { errorMap: () => ({ message: "Role is required" }) }),
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

export type LoginCredentials = z.infer<typeof loginSchema>;

export interface AuthResponse {
  token: string;
  user: {
    _id: string;
    username: string;
    firstName: string;
    lastName: string;
    access: string;
  };
}

export const searchQuerySchema = z.object({
  searchQuery: z.string().min(1, "Search query cannot be empty"),
});

export type SearchQuery = z.infer<typeof searchQuerySchema>;
