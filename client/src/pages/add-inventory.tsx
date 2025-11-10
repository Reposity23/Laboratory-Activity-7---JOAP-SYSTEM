import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertInventoryItemSchema, type InsertInventoryItem } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function AddInventory() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const form = useForm<InsertInventoryItem>({
    resolver: zodResolver(insertInventoryItemSchema),
    defaultValues: {
      itemName: "",
      itemID: "",
      itemPrice: undefined as any,
      itemQuantity: undefined as any,
      category: "",
      supplierID: "",
      supplierName: "",
      supplierContacts: "",
      reorderLevel: undefined as any,
      description: "",
    },
  });

  const addItemMutation = useMutation({
    mutationFn: async (data: InsertInventoryItem) => {
      const res = await apiRequest("POST", "/api/inventory/add", data);
      return res.json();
    },
    onSuccess: (result, variables) => {
      queryClient.invalidateQueries({ 
        predicate: (query) => query.queryKey[0] === "/api/inventory/search" 
      });
      
      toast({
        title: "Item added successfully",
        description: `${variables.itemName} has been added to inventory.`,
      });

      form.reset();
    },
    onError: (error: any) => {
      toast({
        variant: "destructive",
        title: "Failed to add item",
        description: error.message || "Unable to add inventory item. Please try again.",
      });
    },
  });

  const onSubmit = (data: InsertInventoryItem) => {
    addItemMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <Card className="max-w-2xl mx-auto shadow-lg">
        <CardHeader className="space-y-2">
          <CardTitle className="text-3xl font-semibold">Add New Inventory Item</CardTitle>
          <CardDescription className="text-base">
            Add a new item and supplier information to the inventory
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-xl font-medium border-b pb-2">Item Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="itemName" className="text-sm font-medium">
                    Item Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="itemName"
                    data-testid="input-itemName"
                    type="text"
                    placeholder="e.g., Steel Nails 3 inches"
                    className="h-12"
                    {...form.register("itemName")}
                  />
                  {form.formState.errors.itemName && (
                    <p className="text-sm text-destructive mt-1">{form.formState.errors.itemName.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="itemID" className="text-sm font-medium">
                    Item ID <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="itemID"
                    data-testid="input-itemID"
                    type="text"
                    placeholder="e.g., ITM-001"
                    className="h-12"
                    {...form.register("itemID")}
                  />
                  {form.formState.errors.itemID && (
                    <p className="text-sm text-destructive mt-1">{form.formState.errors.itemID.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="itemPrice" className="text-sm font-medium">
                    Item Price (₱) <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="itemPrice"
                    data-testid="input-itemPrice"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    className="h-12"
                    {...form.register("itemPrice", { setValueAs: (v) => v === '' ? undefined : Number(v) })}
                  />
                  {form.formState.errors.itemPrice && (
                    <p className="text-sm text-destructive mt-1">{form.formState.errors.itemPrice.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="itemQuantity" className="text-sm font-medium">
                    Quantity <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="itemQuantity"
                    data-testid="input-itemQuantity"
                    type="number"
                    placeholder="0"
                    className="h-12"
                    {...form.register("itemQuantity", { setValueAs: (v) => v === '' ? undefined : Number(v) })}
                  />
                  {form.formState.errors.itemQuantity && (
                    <p className="text-sm text-destructive mt-1">{form.formState.errors.itemQuantity.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="category" className="text-sm font-medium">
                  Category
                </Label>
                <Input
                  id="category"
                  data-testid="input-category"
                  type="text"
                  placeholder="e.g., Construction Materials"
                  className="h-12"
                  {...form.register("category")}
                />
              </div>
            </div>

            <div className="space-y-6 border-t pt-6">
              <h3 className="text-xl font-medium border-b pb-2">Supplier Information</h3>
              <div className="space-y-2">
                <Label htmlFor="supplierID" className="text-sm font-medium">
                  Supplier ID <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="supplierID"
                  data-testid="input-supplierID"
                  type="text"
                  placeholder="e.g., SUP-001"
                  className="h-12"
                  {...form.register("supplierID")}
                />
                {form.formState.errors.supplierID && (
                  <p className="text-sm text-destructive mt-1">{form.formState.errors.supplierID.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="supplierName" className="text-sm font-medium">
                  Supplier Name
                </Label>
                <Input
                  id="supplierName"
                  data-testid="input-supplierName"
                  type="text"
                  placeholder="e.g., ABC Hardware Supplies"
                  className="h-12"
                  {...form.register("supplierName")}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="supplierContacts" className="text-sm font-medium">
                  Supplier Contacts
                </Label>
                <Input
                  id="supplierContacts"
                  data-testid="input-supplierContacts"
                  type="text"
                  placeholder="e.g., 09171234567, abc@example.com"
                  className="h-12"
                  {...form.register("supplierContacts")}
                />
              </div>
            </div>

            <div className="space-y-6 border-t pt-6">
              <h3 className="text-xl font-medium border-b pb-2">Stock Management</h3>
              <div className="space-y-2">
                <Label htmlFor="reorderLevel" className="text-sm font-medium">
                  Reorder Level
                </Label>
                <Input
                  id="reorderLevel"
                  data-testid="input-reorderLevel"
                  type="number"
                  placeholder="0"
                  className="h-12"
                  {...form.register("reorderLevel", { setValueAs: (v) => v === '' ? undefined : Number(v) })}
                />
                {form.formState.errors.reorderLevel && (
                  <p className="text-sm text-destructive mt-1">{form.formState.errors.reorderLevel.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-sm font-medium">
                  Description
                </Label>
                <Textarea
                  id="description"
                  data-testid="input-description"
                  placeholder="Additional details about the item..."
                  className="min-h-32"
                  {...form.register("description")}
                />
              </div>
            </div>

            <div className="flex justify-end gap-4 pt-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => setLocation("/inventory")}
                className="h-12 px-6"
                data-testid="button-cancel"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="h-12 px-8 text-sm font-medium uppercase tracking-wide"
                disabled={addItemMutation.isPending}
                data-testid="button-submit"
              >
                {addItemMutation.isPending ? "Adding Item..." : "Add Item"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
