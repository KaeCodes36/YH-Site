import { useEffect } from "react";
import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Services() {
  useEffect(() => {
    document.title = "Commercial Painting Services - YellowHats Commercial Painters";
  }, []);

  const services = [
    {
      title: "Office Painting",
      description: "Transform your office space with professional interior and exterior painting that reflects your company's professionalism and enhances employee productivity.",
      features: [
        "Interior wall painting",
        "Exterior building facades",
        "Reception area enhancements",
        "Conference room makeovers",
        "Cubicle and workspace painting",
        "Hallway and common area refresh"
      ],
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      href: "/services/office-painting"
    },
    {
      title: "Warehouse Painting",
      description: "Large-scale warehouse and distribution center painting with durable coatings designed to withstand heavy industrial use and harsh conditions.",
      features: [
        "High-ceiling spray applications",
        "Floor marking and striping",
        "Safety zone painting",
        "Loading dock areas",
        "Storage rack painting",
        "Traffic flow markings"
      ],
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      href: "/services/warehouse-painting"
    },
    {
      title: "Industrial Painting",
      description: "Specialized protective coatings for manufacturing facilities, protecting equipment and structures from chemical exposure and environmental damage.",
      features: [
        "Anti-corrosive coatings",
        "Chemical-resistant paints",
        "High-temperature coatings",
        "Equipment painting",
        "Pipe and ductwork coating",
        "Safety compliance marking"
      ],
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      href: "/services/industrial-painting"
    },
    {
      title: "Retail Painting",
      description: "Create inviting retail environments that enhance customer experience, showcase your brand, and drive sales through strategic color and design choices.",
      features: [
        "Brand-aligned color schemes",
        "Customer area enhancement",
        "Display area painting",
        "Storefront improvements",
        "Fitting room updates",
        "Back-of-house areas"
      ],
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      href: "/services/retail-painting"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-800 to-slate-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Commercial Painting Services
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto">
              Comprehensive commercial painting solutions tailored to your business needs. 
              From small offices to large industrial facilities, we deliver professional results that last.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <Card key={service.title} className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className={`grid grid-cols-1 md:grid-cols-2 ${index % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                  <div className={`${index % 2 === 1 ? 'md:order-2' : ''}`}>
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-64 md:h-full object-cover"
                    />
                  </div>
                  <CardContent className={`p-6 flex flex-col justify-between ${index % 2 === 1 ? 'md:order-1' : ''}`}>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-800 mb-4">{service.title}</h3>
                      <p className="text-slate-600 mb-6">{service.description}</p>
                      
                      <h4 className="font-semibold text-slate-800 mb-3">Services Include:</h4>
                      <ul className="space-y-2 mb-6">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-center text-slate-600">
                            <i className="fas fa-check text-yellowhats-500 mr-2"></i>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <Link href={service.href}>
                      <Button className="w-full bg-yellowhats-500 hover:bg-yellowhats-600">
                        Learn More About {service.title}
                      </Button>
                    </Link>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-yellowhats-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Commercial Space?
          </h2>
          <p className="text-xl text-white mb-8">
            Get a free, detailed quote for your commercial painting project. 
            We'll assess your needs and provide a comprehensive solution.
          </p>
          <Link href="/contact">
            <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-yellowhats-600 font-semibold px-8 py-4 text-lg">
              Request Free Quote
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
