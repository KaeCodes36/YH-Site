import { useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function RetailPainting() {
  useEffect(() => {
    document.title = "Professional Retail Painting Services - YellowHats Commercial Painters";
  }, []);

  const benefits = [
    {
      title: "Brand Enhancement",
      description: "Colors and finishes that align with your brand identity and create memorable customer experiences.",
      icon: "fas fa-palette"
    },
    {
      title: "Customer Experience",
      description: "Inviting environments that encourage customers to spend more time and make purchases.",
      icon: "fas fa-smile"
    },
    {
      title: "Increased Sales",
      description: "Strategic color psychology to influence buying behavior and improve conversion rates.",
      icon: "fas fa-chart-line"
    },
    {
      title: "Professional Image",
      description: "Polished retail spaces that build customer trust and enhance your business reputation.",
      icon: "fas fa-star"
    }
  ];

  const services = [
    "Storefront painting and refresh",
    "Interior retail space painting",
    "Display area enhancement",
    "Fitting room updates",
    "Customer seating areas",
    "Checkout counter areas",
    "Storage and back-office areas",
    "Seasonal color updates"
  ];

  const retailTypes = [
    { name: "Fashion Boutiques", icon: "fas fa-tshirt" },
    { name: "Electronics Stores", icon: "fas fa-mobile-alt" },
    { name: "Furniture Showrooms", icon: "fas fa-couch" },
    { name: "Restaurants & Cafes", icon: "fas fa-utensils" },
    { name: "Beauty Salons", icon: "fas fa-cut" },
    { name: "Bookstores", icon: "fas fa-book" },
    { name: "Jewelry Stores", icon: "fas fa-gem" },
    { name: "Pharmacies", icon: "fas fa-pills" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-slate-800 to-slate-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Professional Retail Painting Services
              </h1>
              <p className="text-xl text-gray-200 mb-8">
                Create inviting retail environments that enhance customer experience, showcase your brand, 
                and drive sales through strategic color and design choices.
              </p>
              <Link href="/contact">
                <Button className="bg-yellowhats-500 hover:bg-yellowhats-600 font-semibold px-8 py-4 text-lg">
                  Get Free Retail Quote
                </Button>
              </Link>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=500"
                alt="Modern retail space with professional painting"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">
              Benefits of Professional Retail Painting
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Transform your retail space into a customer magnet with professional painting that drives sales and enhances your brand.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit) => (
              <Card key={benefit.title} className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-yellowhats-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className={`${benefit.icon} text-yellowhats-600 text-2xl`}></i>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-3">{benefit.title}</h3>
                  <p className="text-slate-600">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-800 mb-6">
                Comprehensive Retail Painting Solutions
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                From storefront refresh to complete interior makeovers, we provide painting services 
                that transform your retail space and enhance the customer journey.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {services.map((service) => (
                  <div key={service} className="flex items-center">
                    <i className="fas fa-check text-yellowhats-500 mr-3"></i>
                    <span className="text-slate-700">{service}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <img 
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=500"
                alt="Beautiful retail interior design"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Retail Types Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">
              Retail Businesses We Serve
            </h2>
            <p className="text-lg text-slate-600">
              Specialized painting solutions for various retail environments
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
            {retailTypes.map((type) => (
              <div key={type.name} className="text-center">
                <div className="w-16 h-16 bg-yellowhats-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <i className={`${type.icon} text-yellowhats-600 text-xl`}></i>
                </div>
                <h3 className="text-sm font-medium text-slate-800">{type.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Color Psychology Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">
              Color Psychology in Retail
            </h2>
            <p className="text-lg text-slate-600">
              Strategic color choices that influence customer behavior and drive sales
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Warm Colors",
                description: "Red, orange, and yellow create urgency and excitement, perfect for sales areas and promotional displays.",
                colors: ["bg-red-500", "bg-orange-500", "bg-yellow-500"]
              },
              {
                title: "Cool Colors", 
                description: "Blue and green promote trust and relaxation, ideal for customer service areas and premium product displays.",
                colors: ["bg-blue-500", "bg-green-500", "bg-teal-500"]
              },
              {
                title: "Neutral Colors",
                description: "White, gray, and beige provide sophisticated backdrops that highlight products without distraction.",
                colors: ["bg-gray-200", "bg-gray-400", "bg-gray-600"]
              }
            ].map((item) => (
              <Card key={item.title} className="shadow-lg">
                <CardContent className="p-8">
                  <div className="flex space-x-2 mb-4">
                    {item.colors.map((color, index) => (
                      <div key={index} className={`w-8 h-8 rounded-full ${color}`}></div>
                    ))}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-3">{item.title}</h3>
                  <p className="text-slate-600">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-yellowhats-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Retail Space?
          </h2>
          <p className="text-xl text-white mb-8">
            Let our retail painting experts help you create an environment that attracts customers and drives sales.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-yellowhats-600 font-semibold px-8 py-4">
                Get Design Consultation
              </Button>
            </Link>
            <a href="tel:+27111234567">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-yellowhats-600 font-semibold px-8 py-4">
                <i className="fas fa-phone mr-2"></i> Discuss Colors
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
