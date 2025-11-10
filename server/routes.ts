import type { Express } from "express";
import { createServer, type Server } from "http";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { connectDB, UserModel, InventoryItemModel, SupplierModel } from "./db";
import {
  insertUserSchema,
  loginSchema,
  insertInventoryItemSchema,
  searchQuerySchema,
} from "@shared/schema";

const JWT_SECRET = process.env.SESSION_SECRET;

if (!JWT_SECRET) {
  throw new Error("SESSION_SECRET environment variable is required");
}

const HARDCODED_ADMINS = [
  {
    username: "ADMINJOAP@2025",
    password: "HARDwARE2025",
    access: "admin",
    firstName: "Admin",
    lastName: "JOAP",
  },
  {
    username: "joapHARDWAREOWNER",
    password: "JOAPSYSTEM2025tip",
    access: "admin",
    firstName: "Owner",
    lastName: "JOAP",
  },
];

export async function registerRoutes(app: Express): Promise<Server> {
  await connectDB();

  app.post("/api/users/register", async (req, res) => {
    try {
      const validatedData = insertUserSchema.parse(req.body);

      const existingUser = await UserModel.findOne({
        $or: [{ username: validatedData.username }, { email: validatedData.email }],
      });

      if (existingUser) {
        return res.status(400).json({
          error: "Username or email already exists",
        });
      }

      const hashedPassword = await bcrypt.hash(validatedData.password, 10);

      const user = new UserModel({
        ...validatedData,
        password: hashedPassword,
      });

      await user.save();

      res.status(201).json({
        message: "User registered successfully",
        user: {
          _id: user._id,
          username: user.username,
          firstName: user.firstName,
          lastName: user.lastName,
          access: user.access,
        },
      });
    } catch (error: any) {
      if (error.name === "ZodError") {
        return res.status(400).json({
          error: "Validation failed",
          details: error.errors,
        });
      }
      res.status(500).json({
        error: "Failed to register user",
        details: error.message,
      });
    }
  });

  app.post("/api/users/login", async (req, res) => {
    try {
      const validatedData = loginSchema.parse(req.body);

      const hardcodedAdmin = HARDCODED_ADMINS.find(
        (admin) => admin.username === validatedData.username
      );

      if (hardcodedAdmin) {
        if (hardcodedAdmin.password === validatedData.password) {
          const token = jwt.sign(
            {
              username: hardcodedAdmin.username,
              access: hardcodedAdmin.access,
            },
            JWT_SECRET,
            { expiresIn: "24h" }
          );

          return res.json({
            token,
            user: {
              _id: "hardcoded-admin",
              username: hardcodedAdmin.username,
              firstName: hardcodedAdmin.firstName,
              lastName: hardcodedAdmin.lastName,
              access: hardcodedAdmin.access,
            },
          });
        } else {
          return res.status(401).json({ error: "Invalid username or password" });
        }
      }

      const user = await UserModel.findOne({ username: validatedData.username });

      if (!user) {
        return res.status(401).json({ error: "Invalid username or password" });
      }

      const isPasswordValid = await bcrypt.compare(validatedData.password, user.password);

      if (!isPasswordValid) {
        return res.status(401).json({ error: "Invalid username or password" });
      }

      const token = jwt.sign(
        {
          userId: user._id,
          username: user.username,
          access: user.access,
        },
        JWT_SECRET,
        { expiresIn: "24h" }
      );

      res.json({
        token,
        user: {
          _id: user._id,
          username: user.username,
          firstName: user.firstName,
          lastName: user.lastName,
          access: user.access,
        },
      });
    } catch (error: any) {
      if (error.name === "ZodError") {
        return res.status(400).json({
          error: "Validation failed",
          details: error.errors,
        });
      }
      res.status(500).json({
        error: "Login failed",
        details: error.message,
      });
    }
  });

  app.post("/api/inventory/add", async (req, res) => {
    try {
      const validatedData = insertInventoryItemSchema.parse(req.body);

      const existingItem = await InventoryItemModel.findOne({ itemID: validatedData.itemID });

      if (existingItem) {
        return res.status(400).json({
          error: "Item ID already exists. Please use a unique Item ID.",
        });
      }

      const item = new InventoryItemModel(validatedData);
      await item.save();

      const existingSupplier = await SupplierModel.findOne({ supplierID: validatedData.supplierID });

      if (!existingSupplier) {
        const supplier = new SupplierModel({
          supplierID: validatedData.supplierID,
          supplierName: validatedData.supplierName || "",
          supplierContacts: validatedData.supplierContacts || "",
        });
        await supplier.save();
      } else if (validatedData.supplierName || validatedData.supplierContacts) {
        await SupplierModel.updateOne(
          { supplierID: validatedData.supplierID },
          {
            $set: {
              ...(validatedData.supplierName && { supplierName: validatedData.supplierName }),
              ...(validatedData.supplierContacts && { supplierContacts: validatedData.supplierContacts }),
            },
          }
        );
      }

      res.status(201).json({
        message: "Inventory item added successfully",
        item: {
          _id: item._id,
          itemName: item.itemName,
          itemID: item.itemID,
        },
      });
    } catch (error: any) {
      if (error.name === "ZodError") {
        return res.status(400).json({
          error: "Validation failed",
          details: error.errors,
        });
      }
      res.status(500).json({
        error: "Failed to add inventory item",
        details: error.message,
      });
    }
  });

  app.get("/api/inventory/search", async (req, res) => {
    try {
      const validatedData = searchQuerySchema.parse({ searchQuery: req.query.q });

      const items = await InventoryItemModel.find({
        $or: [
          { itemName: { $regex: validatedData.searchQuery, $options: "i" } },
          { itemID: { $regex: validatedData.searchQuery, $options: "i" } },
        ],
      });

      res.json({
        items,
        count: items.length,
      });
    } catch (error: any) {
      if (error.name === "ZodError") {
        return res.status(400).json({
          error: "Search query cannot be empty",
          details: error.errors,
        });
      }
      res.status(500).json({
        error: "Search failed",
        details: error.message,
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
