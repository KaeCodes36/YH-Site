import { useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function OfficePainting() {
  useEffect(() => {
    document.title = "Professional Office Painting Services - YellowHats Commercial Painters";
  }, []);

  const benefits = [
    "Enhanced professional image",
    "Improved employee morale and productivity",
    "Better client impressions",
    "Increased property value",
    "Refreshed work environment"
  ];

  const services = [
    {
      title: "Interior Office Painting",
      description: "Complete interior painting including walls, ceilings, trim, and accent features."
    },
    {
      title: "Exterior Building Painting",
      description: "Professional exterior painting to enhance your building's curb appeal and protection."
    },
    {
      title: "Reception Area Enhancement",
      description: "Specialized painting for reception and lobby areas to create impressive first impressions."
    },
    {
      title: "Conference Room Updates",
      description: "Professional conference room painting that reflects your company's brand and values."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-slate-800 to-slate-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Professional Office Painting Services
              </h1>
              <p className="text-xl text-gray-200 mb-8">
                Transform your office environment with professional painting services that enhance productivity, 
                improve employee satisfaction, and create lasting impressions on clients and visitors.
              </p>
              <Link href="/contact">
                <Button className="bg-yellowhats-500 hover:bg-yellowhats-600 font-semibold px-8 py-4 text-lg">
                  Get Free Office Painting Quote
                </Button>
              </Link>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=500"
                alt="Modern office interior with professional painting"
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
              Benefits of Professional Office Painting
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              A professionally painted office space offers numerous advantages for your business, 
              employees, and clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {benefits.map((benefit) => (
              <Card key={benefit} className="text-center p-6">
                <CardContent className="p-0">
                  <div className="w-16 h-16 bg-yellowhats-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-check text-yellowhats-600 text-2xl"></i>
                  </div>
                  <h3 className="font-semibold text-slate-800">{benefit}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">
              Our Office Painting Services
            </h2>
            <p className="text-lg text-slate-600">
              Comprehensive painting solutions for all areas of your office building
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service) => (
              <Card key={service.title} className="shadow-lg">
                <CardContent className="p-8">
                  <div className="w-12 h-12 bg-yellowhats-100 rounded-lg flex items-center justify-center mb-4">
                    <i className="fas fa-building text-yellowhats-600 text-xl"></i>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-3">{service.title}</h3>
                  <p className="text-slate-600">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">
              Our Office Painting Process
            </h2>
            <p className="text-lg text-slate-600">
              We minimize disruption to your business operations while delivering exceptional results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Initial Consultation",
                description: "We assess your office space and discuss your vision, timeline, and budget requirements."
              },
              {
                step: "2",
                title: "Planning & Scheduling",
                description: "We create a detailed plan that works around your business schedule, including after-hours work if needed."
              },
              {
                step: "3",
                title: "Preparation & Protection",
                description: "We carefully prepare surfaces and protect your furniture, equipment, and flooring."
              },
              {
                step: "4",
                title: "Professional Painting",
                description: "Our skilled team applies high-quality paints with precision and attention to detail."
              }
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-yellowhats-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white font-bold text-xl">{item.step}</span>
                </div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">{item.title}</h3>
                <p className="text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-yellowhats-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Transform Your Office Space?
          </h2>
          <p className="text-xl text-white mb-8">
            Contact us today for a free consultation and detailed quote for your office painting project.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-yellowhats-600 font-semibold px-8 py-4">
                Get Free Quote
              </Button>
            </Link>
            <a href="tel:+27111234567">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-yellowhats-600 font-semibold px-8 py-4">
                <i className="fas fa-phone mr-2"></i> Call Now
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
