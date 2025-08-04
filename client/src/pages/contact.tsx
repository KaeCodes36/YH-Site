import { useEffect } from "react";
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

export default function Contact() {
  const { toast } = useToast();
  
  useEffect(() => {
    document.title = "Contact YellowHats Commercial Painters - Get Your Free Quote Today";
  }, []);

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

  const contactInfo = [
    {
      title: "Phone",
      icon: "fas fa-phone",
      info: "+27 11 123 4567",
      action: "tel:+27111234567"
    },
    {
      title: "Email",
      icon: "fas fa-envelope",
      info: "info@yellowhats.co.za",
      action: "mailto:info@yellowhats.co.za"
    },
    {
      title: "Address",
      icon: "fas fa-map-marker-alt",
      info: "123 Commercial Street, Sandton, Johannesburg, 2146",
      action: null
    },
    {
      title: "Business Hours",
      icon: "fas fa-clock",
      info: "Mon-Fri: 7AM-6PM, Sat: 8AM-4PM",
      action: null
    }
  ];

  const offices = [
    {
      city: "Johannesburg",
      address: "123 Commercial Street, Sandton, 2146",
      phone: "+27 11 123 4567",
      areas: "Sandton, Rosebank, Midrand, Fourways"
    },
    {
      city: "Cape Town",
      address: "456 Business Plaza, Tyger Valley, 7530",
      phone: "+27 21 456 7890",
      areas: "CBD, Tyger Valley, Century City, Bellville"
    },
    {
      city: "Durban",
      address: "789 Corporate Center, Umhlanga, 4319",
      phone: "+27 31 789 0123",
      areas: "Umhlanga, Pinetown, Westville, Phoenix"
    },
    {
      city: "Pretoria",
      address: "321 Office Park, Centurion, 0157",
      phone: "+27 12 321 4567",
      areas: "Centurion, Hatfield, Menlyn, Brooklyn"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-800 to-slate-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Contact YellowHats Commercial Painters
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-8">
              Ready to transform your commercial space? Get in touch with South Africa's premier 
              commercial painting specialists for a free consultation and detailed quote.
            </p>
            <div className="flex items-center justify-center space-x-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-yellowhats-400">24 Hours</div>
                <div className="text-sm">Response Time</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellowhats-400">Free</div>
                <div className="text-sm">Detailed Quotes</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-yellowhats-400">2 Year</div>
                <div className="text-sm">Warranty</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card className="shadow-xl">
                <CardContent className="p-8">
                  <h2 className="text-2xl font-bold text-slate-800 mb-6">Request Your Free Commercial Painting Quote</h2>
                  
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

            {/* Contact Information */}
            <div className="space-y-6">
              <Card className="shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-slate-800 mb-4">Get in Touch</h3>
                  <div className="space-y-4">
                    {contactInfo.map((item) => (
                      <div key={item.title} className="flex items-start">
                        <div className="w-12 h-12 bg-yellowhats-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                          <i className={`${item.icon} text-yellowhats-600`}></i>
                        </div>
                        <div>
                          <h4 className="font-medium text-slate-800">{item.title}</h4>
                          {item.action ? (
                            <a href={item.action} className="text-slate-600 hover:text-yellowhats-600 transition-colors">
                              {item.info}
                            </a>
                          ) : (
                            <p className="text-slate-600">{item.info}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-slate-800 mb-4">Why Choose YellowHats?</h3>
                  <div className="space-y-3">
                    {[
                      "South Africa's first commercial-only painting company",
                      "2-year warranty on all commercial projects",
                      "Free detailed quotes within 24 hours",
                      "Minimal disruption to business operations",
                      "Premium commercial-grade materials only"
                    ].map((point) => (
                      <div key={point} className="flex items-start">
                        <i className="fas fa-check text-yellowhats-500 mr-3 mt-1"></i>
                        <span className="text-slate-600 text-sm">{point}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Office Locations */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Our Offices Across South Africa</h2>
            <p className="text-lg text-slate-600">Local presence in major business centers</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {offices.map((office) => (
              <Card key={office.city} className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="w-16 h-16 bg-yellowhats-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-map-marker-alt text-yellowhats-600 text-2xl"></i>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800 text-center mb-4">{office.city}</h3>
                  
                  <div className="space-y-3 text-sm">
                    <div className="flex items-start">
                      <i className="fas fa-building text-yellowhats-500 mr-2 mt-1 flex-shrink-0"></i>
                      <span className="text-slate-600">{office.address}</span>
                    </div>
                    <div className="flex items-center">
                      <i className="fas fa-phone text-yellowhats-500 mr-2 flex-shrink-0"></i>
                      <a href={`tel:${office.phone.replace(/\s/g, '')}`} className="text-slate-600 hover:text-yellowhats-600">
                        {office.phone}
                      </a>
                    </div>
                    <div className="flex items-start">
                      <i className="fas fa-map text-yellowhats-500 mr-2 mt-1 flex-shrink-0"></i>
                      <span className="text-slate-600">{office.areas}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Frequently Asked Questions</h2>
            <p className="text-lg text-slate-600">Common questions about our commercial painting services</p>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "How quickly can you provide a quote?",
                answer: "We provide detailed quotes within 24 hours of receiving your project information. For urgent projects, we can often provide initial estimates within a few hours."
              },
              {
                question: "Do you work outside of business hours?",
                answer: "Yes, we understand that business operations are crucial. We offer flexible scheduling including evenings, weekends, and after-hours work to minimize disruption to your business."
              },
              {
                question: "What's included in your 2-year warranty?",
                answer: "Our comprehensive warranty covers paint adhesion, color consistency, and workmanship. We'll return to address any issues covered under warranty at no additional cost."
              },
              {
                question: "Do you handle large commercial projects?",
                answer: "Absolutely. We specialize in large-scale commercial projects and have the equipment, team, and experience to handle projects of any size, from small offices to massive industrial facilities."
              },
              {
                question: "What safety measures do you follow?",
                answer: "We maintain strict safety protocols in compliance with OSHA standards, carry comprehensive insurance, and ensure all team members are trained in commercial painting safety procedures."
              }
            ].map((faq, index) => (
              <Card key={index} className="shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-slate-800 mb-3">{faq.question}</h3>
                  <p className="text-slate-600">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-yellowhats-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-white mb-8">
            Contact us today for your free consultation and detailed commercial painting quote.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <a href="tel:+27111234567">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-yellowhats-600 font-semibold px-8 py-4">
                <i className="fas fa-phone mr-2"></i> Call Now: +27 11 123 4567
              </Button>
            </a>
            <a href="mailto:info@yellowhats.co.za">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-yellowhats-600 font-semibold px-8 py-4">
                <i className="fas fa-envelope mr-2"></i> Email Us
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
