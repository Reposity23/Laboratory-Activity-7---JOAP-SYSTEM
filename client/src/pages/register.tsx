import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertUserSchema, type InsertUser } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function Register() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const form = useForm<InsertUser>({
    resolver: zodResolver(insertUserSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      mobileNumber: "",
      username: "",
      password: "",
      confirmPassword: "",
      access: undefined,
      securityQuestion: "",
      securityAnswer: "",
    },
  });

  const registerMutation = useMutation({
    mutationFn: async (data: InsertUser) => {
      const res = await apiRequest("POST", "/api/users/register", data);
      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Registration successful",
        description: "Your account has been created. Please sign in.",
      });
      setLocation("/");
    },
    onError: (error: any) => {
      toast({
        variant: "destructive",
        title: "Registration failed",
        description: error.message || "Unable to create account. Please try again.",
      });
    },
  });

  const onSubmit = (data: InsertUser) => {
    registerMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4">
      <Card className="max-w-2xl mx-auto shadow-lg">
        <CardHeader className="space-y-2">
          <CardTitle className="text-3xl font-semibold">User Registration</CardTitle>
          <CardDescription className="text-base">
            Create a new employee account for JOAP Hardware Trading
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="space-y-6">
              <h3 className="text-xl font-medium border-b pb-2">Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-sm font-medium">
                    First Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="firstName"
                    data-testid="input-firstName"
                    type="text"
                    placeholder="Juan"
                    className="h-12"
                    {...form.register("firstName")}
                  />
                  {form.formState.errors.firstName && (
                    <p className="text-sm text-destructive mt-1">{form.formState.errors.firstName.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-sm font-medium">
                    Last Name <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="lastName"
                    data-testid="input-lastName"
                    type="text"
                    placeholder="Dela Cruz"
                    className="h-12"
                    {...form.register("lastName")}
                  />
                  {form.formState.errors.lastName && (
                    <p className="text-sm text-destructive mt-1">{form.formState.errors.lastName.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium">
                  Email Address <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="email"
                  data-testid="input-email"
                  type="email"
                  placeholder="juan.delacruz@example.com"
                  className="h-12"
                  {...form.register("email")}
                />
                {form.formState.errors.email && (
                  <p className="text-sm text-destructive mt-1">{form.formState.errors.email.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="mobileNumber" className="text-sm font-medium">
                  Mobile Number <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="mobileNumber"
                  data-testid="input-mobileNumber"
                  type="text"
                  placeholder="09171234567"
                  className="h-12"
                  {...form.register("mobileNumber")}
                />
                {form.formState.errors.mobileNumber && (
                  <p className="text-sm text-destructive mt-1">{form.formState.errors.mobileNumber.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-6 border-t pt-6">
              <h3 className="text-xl font-medium border-b pb-2">Account Details</h3>
              <div className="space-y-2">
                <Label htmlFor="username" className="text-sm font-medium">
                  Username <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="username"
                  data-testid="input-username"
                  type="text"
                  placeholder="Choose a unique username"
                  className="h-12"
                  {...form.register("username")}
                />
                {form.formState.errors.username && (
                  <p className="text-sm text-destructive mt-1">{form.formState.errors.username.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-sm font-medium">
                    Password <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="password"
                    data-testid="input-password"
                    type="password"
                    placeholder="At least 8 characters"
                    className="h-12"
                    {...form.register("password")}
                  />
                  {form.formState.errors.password && (
                    <p className="text-sm text-destructive mt-1">{form.formState.errors.password.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-sm font-medium">
                    Confirm Password <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="confirmPassword"
                    data-testid="input-confirmPassword"
                    type="password"
                    placeholder="Re-enter your password"
                    className="h-12"
                    {...form.register("confirmPassword")}
                  />
                  {form.formState.errors.confirmPassword && (
                    <p className="text-sm text-destructive mt-1">{form.formState.errors.confirmPassword.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="access" className="text-sm font-medium">
                  Access Level <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={form.watch("access")}
                  onValueChange={(value) => form.setValue("access", value as "admin" | "employee")}
                >
                  <SelectTrigger
                    id="access"
                    data-testid="select-access"
                    className="h-12 w-full"
                  >
                    <SelectValue placeholder="Select access level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="admin" data-testid="option-admin">Admin</SelectItem>
                    <SelectItem value="employee" data-testid="option-employee">Employee</SelectItem>
                  </SelectContent>
                </Select>
                {form.formState.errors.access && (
                  <p className="text-sm text-destructive mt-1">{form.formState.errors.access.message}</p>
                )}
              </div>
            </div>

            <div className="space-y-6 border-t pt-6">
              <h3 className="text-xl font-medium border-b pb-2">Security</h3>
              <div className="space-y-2">
                <Label htmlFor="securityQuestion" className="text-sm font-medium">
                  Security Question <span className="text-destructive">*</span>
                </Label>
                <Select
                  value={form.watch("securityQuestion")}
                  onValueChange={(value) => form.setValue("securityQuestion", value)}
                >
                  <SelectTrigger
                    id="securityQuestion"
                    data-testid="select-securityQuestion"
                    className="h-12 w-full"
                  >
                    <SelectValue placeholder="Select a security question" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="What is your mother's maiden name?" data-testid="option-question1">
                      What is your mother's maiden name?
                    </SelectItem>
                    <SelectItem value="What was the name of your first pet?" data-testid="option-question2">
                      What was the name of your first pet?
                    </SelectItem>
                  </SelectContent>
                </Select>
                {form.formState.errors.securityQuestion && (
                  <p className="text-sm text-destructive mt-1">{form.formState.errors.securityQuestion.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="securityAnswer" className="text-sm font-medium">
                  Security Answer <span className="text-destructive">*</span>
                </Label>
                <Input
                  id="securityAnswer"
                  data-testid="input-securityAnswer"
                  type="text"
                  placeholder="Your answer"
                  className="h-12"
                  {...form.register("securityAnswer")}
                />
                {form.formState.errors.securityAnswer && (
                  <p className="text-sm text-destructive mt-1">{form.formState.errors.securityAnswer.message}</p>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-4 pt-6">
              <Button
                type="button"
                variant="outline"
                onClick={() => setLocation("/")}
                className="h-12 px-6"
                data-testid="button-cancel"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="h-12 px-8 text-sm font-medium uppercase tracking-wide"
                disabled={registerMutation.isPending}
                data-testid="button-submit"
              >
                {registerMutation.isPending ? "Creating Account..." : "Create Account"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
