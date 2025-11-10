import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { type InventoryItem } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { Search, Plus, Package } from "lucide-react";
import { apiRequest } from "@/lib/queryClient";

export default function Inventory() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSearch, setActiveSearch] = useState("");

  const { data: searchResults, isLoading, error } = useQuery<{ items: InventoryItem[]; count: number }>({
    queryKey: ["/api/inventory/search", activeSearch],
    queryFn: async () => {
      const res = await apiRequest("GET", `/api/inventory/search?q=${encodeURIComponent(activeSearch)}`);
      return res.json();
    },
    enabled: activeSearch.length > 0,
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!searchQuery.trim()) {
      toast({
        variant: "destructive",
        title: "Search query required",
        description: "Please enter an item name or ID to search.",
      });
      return;
    }

    setActiveSearch(searchQuery);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setLocation("/");
  };

  const hasSearched = activeSearch.length > 0;
  const items = searchResults?.items || [];

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-card border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-foreground">JOAP Hardware Trading</h1>
              <p className="text-sm text-muted-foreground">Inventory Management System</p>
            </div>
            <Button
              variant="outline"
              onClick={handleLogout}
              data-testid="button-logout"
            >
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Card className="shadow-lg">
            <CardHeader className="space-y-2">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl font-semibold">Inventory Search</CardTitle>
                  <CardDescription className="text-base">
                    Search for items by name or ID
                  </CardDescription>
                </div>
                <Button
                  onClick={() => setLocation("/add-inventory")}
                  className="h-12 px-6"
                  data-testid="button-add-item"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Add New Item
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSearch} className="flex gap-4">
                <div className="flex-1 space-y-2">
                  <Label htmlFor="search" className="text-sm font-medium">
                    Search Query
                  </Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                    <Input
                      id="search"
                      data-testid="input-search"
                      type="text"
                      placeholder="Enter item name or ID..."
                      className="h-12 pl-10"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                </div>
                <div className="flex items-end">
                  <Button
                    type="submit"
                    className="h-12 px-8 text-sm font-medium uppercase tracking-wide"
                    disabled={isLoading}
                    data-testid="button-search"
                  >
                    {isLoading ? "Searching..." : "Search"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {hasSearched && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">
                Search Results
                {items.length > 0 && (
                  <span className="text-muted-foreground ml-2">({items.length} items)</span>
                )}
              </h2>
            </div>

            {isLoading ? (
              <Card>
                <CardContent className="py-12">
                  <div className="text-center">
                    <p className="text-lg text-muted-foreground">Loading...</p>
                  </div>
                </CardContent>
              </Card>
            ) : items.length === 0 ? (
              <Card>
                <CardContent className="py-12">
                  <div className="text-center">
                    <Package className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                    <p className="text-lg text-muted-foreground">No items found</p>
                    <p className="text-sm text-muted-foreground mt-2">
                      Try a different search term or add a new item to inventory
                    </p>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {items.map((item) => (
                  <Card key={item._id} className="shadow-md hover:shadow-lg transition-shadow" data-testid={`card-item-${item._id}`}>
                    <CardHeader>
                      <CardTitle className="text-lg">{item.itemName}</CardTitle>
                      <CardDescription>ID: {item.itemID}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Price:</span>
                        <span className="font-medium">₱{item.itemPrice.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Quantity:</span>
                        <span className="font-medium" data-testid={`text-quantity-${item._id}`}>{item.itemQuantity}</span>
                      </div>
                      {item.category && (
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Category:</span>
                          <span className="font-medium">{item.category}</span>
                        </div>
                      )}
                      {item.supplierName && (
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Supplier:</span>
                          <span className="font-medium">{item.supplierName}</span>
                        </div>
                      )}
                      {item.description && (
                        <div className="pt-2 border-t">
                          <p className="text-xs text-muted-foreground">{item.description}</p>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
