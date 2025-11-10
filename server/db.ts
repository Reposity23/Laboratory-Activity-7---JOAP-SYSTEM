import mongoose from "mongoose";

const MONGODB_URI = "mongodb://mongo:GetKJBcOBqYPbAeWgnqAiKJbdiKTaiwk@metro.proxy.rlwy.net:59892";

export async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("✓ Connected to MongoDB (Railway)");
  } catch (error) {
    console.error("✗ MongoDB connection error:", error);
    process.exit(1);
  }
}

const userSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  mobileNumber: { type: String, required: true },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  access: { type: String, enum: ["admin", "employee"], required: true },
  securityQuestion: { type: String, required: true },
  securityAnswer: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const inventoryItemSchema = new mongoose.Schema({
  itemName: { type: String, required: true },
  itemID: { type: String, required: true, unique: true },
  itemPrice: { type: Number, required: true },
  itemQuantity: { type: Number, required: true },
  category: { type: String },
  supplierID: { type: String, required: true },
  supplierName: { type: String },
  supplierContacts: { type: String },
  reorderLevel: { type: Number, default: 0 },
  description: { type: String },
  createdAt: { type: Date, default: Date.now },
});

const supplierSchema = new mongoose.Schema({
  supplierID: { type: String, required: true, unique: true },
  supplierName: { type: String },
  supplierContacts: { type: String },
  createdAt: { type: Date, default: Date.now },
});

export const UserModel = mongoose.model("User", userSchema);
export const InventoryItemModel = mongoose.model("InventoryItem", inventoryItemSchema);
export const SupplierModel = mongoose.model("Supplier", supplierSchema);
