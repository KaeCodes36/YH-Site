import { useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function IndustrialPainting() {
  useEffect(() => {
    document.title = "Industrial Painting & Protective Coatings - YellowHats Commercial Painters";
  }, []);

  const specialtyCoatings = [
    {
      title: "Anti-Corrosive Coatings",
      description: "Protect metal surfaces from rust and corrosion in harsh industrial environments.",
      icon: "fas fa-shield-alt"
    },
    {
      title: "Chemical-Resistant Paints",
      description: "Specialized coatings that withstand exposure to acids, alkalis, and industrial chemicals.",
      icon: "fas fa-flask"
    },
    {
      title: "High-Temperature Coatings",
      description: "Heat-resistant paints for equipment and surfaces exposed to extreme temperatures.",
      icon: "fas fa-thermometer-half"
    },
    {
      title: "Fire-Retardant Coatings",
      description: "Safety coatings that help prevent fire spread and protect structural integrity.",
      icon: "fas fa-fire-extinguisher"
    }
  ];

  const industries = [
    "Manufacturing facilities",
    "Chemical processing plants",
    "Power generation facilities",
    "Mining operations",
    "Food processing plants",
    "Pharmaceutical facilities",
    "Oil and gas installations",
    "Water treatment plants"
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-slate-800 to-slate-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Industrial Painting & Protective Coatings
              </h1>
              <p className="text-xl text-gray-200 mb-8">
                Specialized protective coatings for manufacturing facilities, protecting equipment 
                and structures from chemical exposure, extreme temperatures, and environmental damage.
              </p>
              <Link href="/contact">
                <Button className="bg-yellowhats-500 hover:bg-yellowhats-600 font-semibold px-8 py-4 text-lg">
                  Get Industrial Coating Quote
                </Button>
              </Link>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=500"
                alt="Industrial facility with protective coatings"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Specialty Coatings Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">
              Specialized Industrial Coatings
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              Advanced protective coatings designed to withstand the most challenging industrial conditions 
              while providing long-lasting protection and performance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {specialtyCoatings.map((coating) => (
              <Card key={coating.title} className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-yellowhats-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className={`${coating.icon} text-yellowhats-600 text-2xl`}></i>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-3">{coating.title}</h3>
                  <p className="text-slate-600">{coating.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-800 mb-6">
                Industries We Serve
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                Our industrial painting expertise spans across various industries, each with unique 
                requirements for safety, compliance, and environmental protection.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {industries.map((industry) => (
                  <div key={industry} className="flex items-center">
                    <i className="fas fa-industry text-yellowhats-500 mr-3"></i>
                    <span className="text-slate-700">{industry}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <img 
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=500"
                alt="Industrial painting professionals"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Safety & Compliance Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">
              Safety & Compliance First
            </h2>
            <p className="text-lg text-slate-600">
              Our industrial painting services prioritize safety and regulatory compliance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Safety Protocols",
                description: "Strict adherence to workplace safety standards and OSHA requirements for industrial environments.",
                icon: "fas fa-hard-hat"
              },
              {
                title: "Environmental Compliance",
                description: "Eco-friendly coatings and application methods that meet environmental regulations and standards.",
                icon: "fas fa-leaf"
              },
              {
                title: "Quality Assurance",
                description: "Rigorous quality control processes to ensure coating performance and longevity in harsh conditions.",
                icon: "fas fa-check-circle"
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

      {/* Process Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">
              Our Industrial Painting Process
            </h2>
            <p className="text-lg text-slate-600">
              Systematic approach ensuring optimal coating performance and facility safety
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: "1",
                title: "Site Assessment",
                description: "Comprehensive evaluation of facility conditions, environmental factors, and coating requirements."
              },
              {
                step: "2",
                title: "Surface Preparation",
                description: "Thorough cleaning, degreasing, and surface preparation using appropriate industrial methods."
              },
              {
                step: "3",
                title: "Coating Application",
                description: "Professional application of specialized coatings using advanced equipment and techniques."
              },
              {
                step: "4",
                title: "Quality Control",
                description: "Comprehensive inspection and testing to ensure coating adhesion, thickness, and performance standards."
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
            Protect Your Industrial Investment
          </h2>
          <p className="text-xl text-white mb-8">
            Contact our industrial coating specialists for a comprehensive assessment and customized protection solution.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-yellowhats-600 font-semibold px-8 py-4">
                Request Assessment
              </Button>
            </Link>
            <a href="tel:+27111234567">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-yellowhats-600 font-semibold px-8 py-4">
                <i className="fas fa-phone mr-2"></i> Speak to Specialist
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
