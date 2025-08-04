import { useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function WarehousePainting() {
  useEffect(() => {
    document.title = "Professional Warehouse Painting Services - YellowHats Commercial Painters";
  }, []);

  const features = [
    {
      title: "High-Ceiling Specialists",
      description: "Expert spray application for warehouses with high ceilings and large open spaces.",
      icon: "fas fa-arrow-up"
    },
    {
      title: "Durable Coatings",
      description: "Industrial-grade paints designed to withstand heavy traffic and harsh conditions.",
      icon: "fas fa-shield-alt"
    },
    {
      title: "Safety Compliance",
      description: "Floor markings, safety zones, and compliance with workplace safety regulations.",
      icon: "fas fa-hard-hat"
    },
    {
      title: "Minimal Downtime",
      description: "Flexible scheduling to minimize disruption to your warehouse operations.",
      icon: "fas fa-clock"
    }
  ];

  const services = [
    "High-ceiling spray applications",
    "Floor marking and striping",
    "Safety zone painting",
    "Loading dock areas",
    "Storage rack painting",
    "Traffic flow markings",
    "Equipment protection",
    "Concrete floor coatings"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-slate-800 to-slate-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Professional Warehouse Painting Services
              </h1>
              <p className="text-xl text-gray-200 mb-8">
                Large-scale warehouse and distribution center painting with durable coatings 
                designed to withstand heavy industrial use and harsh working conditions.
              </p>
              <Link href="/contact">
                <Button className="bg-yellowhats-500 hover:bg-yellowhats-600 font-semibold px-8 py-4 text-lg">
                  Get Free Warehouse Quote
                </Button>
              </Link>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=500"
                alt="Large warehouse interior with professional painting"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">
              Why Choose Our Warehouse Painting Services
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Specialized expertise in large-scale warehouse painting with focus on durability, 
              safety, and operational efficiency.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
              <Card key={feature.title} className="text-center shadow-lg">
                <CardContent className="p-8">
                  <div className="w-16 h-16 bg-yellowhats-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className={`${feature.icon} text-yellowhats-600 text-2xl`}></i>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-3">{feature.title}</h3>
                  <p className="text-slate-600">{feature.description}</p>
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
                Comprehensive Warehouse Painting Solutions
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                From structural painting to safety markings, we provide complete warehouse 
                painting services that enhance both functionality and appearance.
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
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=500"
                alt="Warehouse painting team at work"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Specialized Equipment Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">
              Specialized Equipment for Large-Scale Projects
            </h2>
            <p className="text-lg text-slate-600">
              Professional equipment and techniques for efficient warehouse painting
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Airless Spray Systems",
                description: "High-capacity spray equipment for efficient coverage of large wall and ceiling surfaces.",
                icon: "fas fa-spray-can"
              },
              {
                title: "Lift Equipment",
                description: "Professional scissor lifts and boom lifts for safe access to high ceilings and elevated areas.",
                icon: "fas fa-tools"
              },
              {
                title: "Floor Marking Equipment",
                description: "Precision line striping machines for accurate safety markings and traffic flow patterns.",
                icon: "fas fa-road"
              }
            ].map((item) => (
              <Card key={item.title} className="shadow-lg">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-yellowhats-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className={`${item.icon} text-yellowhats-600 text-2xl`}></i>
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
            Transform Your Warehouse Environment
          </h2>
          <p className="text-xl text-white mb-8">
            Professional warehouse painting that improves safety, enhances operations, and creates a better working environment.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-yellowhats-600 font-semibold px-8 py-4">
                Request Warehouse Quote
              </Button>
            </Link>
            <a href="tel:+27111234567">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-yellowhats-600 font-semibold px-8 py-4">
                <i className="fas fa-phone mr-2"></i> Discuss Your Project
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
