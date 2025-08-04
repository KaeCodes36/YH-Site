import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const { toast } = useToast();

  const newsletterMutation = useMutation({
    mutationFn: (email: string) => apiRequest("POST", "/api/newsletter", { email }),
    onSuccess: () => {
      toast({
        title: "Success!",
        description: "You've been subscribed to our newsletter.",
      });
      setEmail("");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to subscribe. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      newsletterMutation.mutate(email);
    }
  };

  return (
    <footer className="bg-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-yellowhats-500 rounded-full flex items-center justify-center mr-3">
                <i className="fas fa-hard-hat text-white text-xl"></i>
              </div>
              <div>
                <h3 className="text-2xl font-bold">YellowHats</h3>
                <p className="text-sm text-gray-300">Commercial Painters</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              South Africa's first commercial-only painting company, delivering professional results for businesses across the country.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-yellowhats-400 transition-colors">
                <i className="fab fa-facebook text-xl"></i>
              </a>
              <a href="#" className="text-gray-300 hover:text-yellowhats-400 transition-colors">
                <i className="fab fa-twitter text-xl"></i>
              </a>
              <a href="#" className="text-gray-300 hover:text-yellowhats-400 transition-colors">
                <i className="fab fa-linkedin text-xl"></i>
              </a>
              <a href="#" className="text-gray-300 hover:text-yellowhats-400 transition-colors">
                <i className="fab fa-instagram text-xl"></i>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Our Services</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/services/office-painting" className="text-gray-300 hover:text-yellowhats-400 transition-colors">
                  Office Painting
                </Link>
              </li>
              <li>
                <Link href="/services/warehouse-painting" className="text-gray-300 hover:text-yellowhats-400 transition-colors">
                  Warehouse Painting
                </Link>
              </li>
              <li>
                <Link href="/services/industrial-painting" className="text-gray-300 hover:text-yellowhats-400 transition-colors">
                  Industrial Painting
                </Link>
              </li>
              <li>
                <Link href="/services/retail-painting" className="text-gray-300 hover:text-yellowhats-400 transition-colors">
                  Retail Painting
                </Link>
              </li>
              <li>
                <a href="#specialty-coatings" className="text-gray-300 hover:text-yellowhats-400 transition-colors">
                  Specialty Coatings
                </a>
              </li>
              <li>
                <a href="#maintenance" className="text-gray-300 hover:text-yellowhats-400 transition-colors">
                  Maintenance Programs
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Information</h4>
            <ul className="space-y-3">
              <li className="flex items-center">
                <i className="fas fa-phone mr-3 text-yellowhats-400"></i>
                <span className="text-gray-300">+27 11 123 4567</span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-envelope mr-3 text-yellowhats-400"></i>
                <span className="text-gray-300">info@yellowhats.co.za</span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-map-marker-alt mr-3 mt-1 text-yellowhats-400"></i>
                <span className="text-gray-300">
                  123 Commercial Street<br />
                  Sandton, Johannesburg<br />
                  2146, South Africa
                </span>
              </li>
              <li className="flex items-start">
                <i className="fas fa-clock mr-3 mt-1 text-yellowhats-400"></i>
                <span className="text-gray-300">
                  Mon-Fri: 7AM-6PM<br />
                  Sat: 8AM-4PM
                </span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Stay Updated</h4>
            <p className="text-gray-300 mb-4">Get the latest commercial painting tips and industry insights.</p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-slate-700 border-slate-600 text-white placeholder-gray-400"
                required
              />
              <Button 
                type="submit" 
                className="w-full bg-yellowhats-500 hover:bg-yellowhats-600"
                disabled={newsletterMutation.isPending}
              >
                {newsletterMutation.isPending ? "Subscribing..." : "Subscribe"}
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-300 text-sm">
              © 2024 YellowHats Commercial Painters. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#privacy" className="text-gray-300 hover:text-yellowhats-400 text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="#terms" className="text-gray-300 hover:text-yellowhats-400 text-sm transition-colors">
                Terms of Service
              </a>
              <a href="#warranty" className="text-gray-300 hover:text-yellowhats-400 text-sm transition-colors">
                Warranty Information
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
