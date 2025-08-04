import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";

export default function ServicesOverview() {
  const services = [
    {
      title: "Office Painting",
      description: "Professional office environments that inspire productivity and create lasting impressions on clients and employees.",
      icon: "fas fa-building",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
      href: "/services/office-painting"
    },
    {
      title: "Warehouse Painting",
      description: "Large-scale warehouse and distribution center painting with durable coatings designed for industrial environments.",
      icon: "fas fa-warehouse",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
      href: "/services/warehouse-painting"
    },
    {
      title: "Industrial Painting",
      description: "Specialized coatings for manufacturing facilities, protecting against harsh conditions and chemical exposure.",
      icon: "fas fa-industry",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
      href: "/services/industrial-painting"
    },
    {
      title: "Retail Painting",
      description: "Create inviting retail environments that enhance customer experience and reflect your brand identity.",
      icon: "fas fa-store",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250",
      href: "/services/retail-painting"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">Commercial Painting Services</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Specializing exclusively in commercial painting, we understand the unique requirements of business environments and deliver solutions that enhance your professional image.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <Card key={service.title} className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
              <img 
                src={service.image} 
                alt={service.title} 
                className="w-full h-48 object-cover"
              />
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-yellowhats-100 rounded-lg flex items-center justify-center mb-4">
                  <i className={`${service.icon} text-yellowhats-600 text-xl`}></i>
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-3">{service.title}</h3>
                <p className="text-slate-600 mb-4">{service.description}</p>
                <Link href={service.href} className="text-yellowhats-600 hover:text-yellowhats-700 font-medium">
                  Learn More →
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
