import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { insertQuoteRequestSchema, type InsertQuoteRequest } from "@shared/schema";

export default function ContactForm() {
  const { toast } = useToast();
  
  const form = useForm<InsertQuoteRequest>({
    resolver: zodResolver(insertQuoteRequestSchema),
    defaultValues: {
      companyName: "",
      contactName: "",
      email: "",
      phone: "",
      serviceType: "office",
      location: "",
      projectDetails: "",
      newsletter: false,
    },
  });

  const submitMutation = useMutation({
    mutationFn: (data: InsertQuoteRequest) => apiRequest("POST", "/api/quote-requests", data),
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "Your quote request has been submitted. We'll contact you within 24 hours.",
      });
      form.reset();
    },
    onError: (error: any) => {
      toast({
        title: "Error",
        description: error.message || "Failed to submit quote request. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertQuoteRequest) => {
    submitMutation.mutate(data);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Request Your Free Commercial Painting Quote
          </h2>
          <p className="text-xl text-slate-600">
            Get a detailed estimate for your commercial painting project within 24 hours
          </p>
        </div>

        <Card className="shadow-xl">
          <CardContent className="p-8">
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="companyName">Company Name *</Label>
                <Input
                  id="companyName"
                  {...form.register("companyName")}
                  className="mt-2"
                />
                {form.formState.errors.companyName && (
                  <p className="text-red-500 text-sm mt-1">{form.formState.errors.companyName.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="contactName">Contact Person *</Label>
                <Input
                  id="contactName"
                  {...form.register("contactName")}
                  className="mt-2"
                />
                {form.formState.errors.contactName && (
                  <p className="text-red-500 text-sm mt-1">{form.formState.errors.contactName.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  {...form.register("email")}
                  className="mt-2"
                />
                {form.formState.errors.email && (
                  <p className="text-red-500 text-sm mt-1">{form.formState.errors.email.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  {...form.register("phone")}
                  className="mt-2"
                />
                {form.formState.errors.phone && (
                  <p className="text-red-500 text-sm mt-1">{form.formState.errors.phone.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="serviceType">Service Type *</Label>
                <Select onValueChange={(value) => form.setValue("serviceType", value as any)}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Select Service Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="office">Office Painting</SelectItem>
                    <SelectItem value="warehouse">Warehouse Painting</SelectItem>
                    <SelectItem value="industrial">Industrial Painting</SelectItem>
                    <SelectItem value="retail">Retail Painting</SelectItem>
                    <SelectItem value="mixed">Multiple Services</SelectItem>
                  </SelectContent>
                </Select>
                {form.formState.errors.serviceType && (
                  <p className="text-red-500 text-sm mt-1">{form.formState.errors.serviceType.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="location">Project Location *</Label>
                <Input
                  id="location"
                  placeholder="City, Province"
                  {...form.register("location")}
                  className="mt-2"
                />
                {form.formState.errors.location && (
                  <p className="text-red-500 text-sm mt-1">{form.formState.errors.location.message}</p>
                )}
              </div>

              <div className="md:col-span-2">
                <Label htmlFor="projectDetails">Project Details</Label>
                <Textarea
                  id="projectDetails"
                  rows={5}
                  placeholder="Please describe your commercial painting project, including square footage, timeline, and any specific requirements..."
                  {...form.register("projectDetails")}
                  className="mt-2"
                />
              </div>

              <div className="md:col-span-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="newsletter"
                    checked={form.watch("newsletter")}
                    onCheckedChange={(checked) => form.setValue("newsletter", checked as boolean)}
                  />
                  <Label htmlFor="newsletter" className="text-sm">
                    Subscribe to our newsletter for commercial painting tips and industry insights
                  </Label>
                </div>
              </div>

              <div className="md:col-span-2">
                <Button 
                  type="submit" 
                  className="w-full bg-yellowhats-500 hover:bg-yellowhats-600 text-white font-bold py-4 px-8 text-lg shadow-lg"
                  disabled={submitMutation.isPending}
                >
                  {submitMutation.isPending ? "Submitting..." : "Request Free Quote"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
