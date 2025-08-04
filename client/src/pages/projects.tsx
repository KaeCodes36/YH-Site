import { useEffect, useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Projects() {
  useEffect(() => {
    document.title = "Commercial Painting Projects Portfolio - YellowHats Commercial Painters";
  }, []);

  const [selectedCategory, setSelectedCategory] = useState("all");

  const projects = [
    {
      id: 1,
      title: "Johannesburg Corporate Center",
      category: "office",
      type: "Office Complex",
      location: "Sandton, Johannesburg",
      size: "15,000 sqm",
      duration: "6 weeks",
      description: "Complete interior and exterior renovation of a 20-story corporate office building, including modern color schemes and professional finishes.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      beforeImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      features: ["Eco-friendly paints", "Fire-retardant coatings", "Brand color integration", "Minimal disruption schedule"]
    },
    {
      id: 2,
      title: "Cape Town Distribution Center",
      category: "warehouse",
      type: "Warehouse & Logistics",
      location: "Bellville, Cape Town",
      size: "25,000 sqm",
      duration: "8 weeks",
      description: "Large-scale warehouse painting including high-ceiling spray application, floor markings, and safety zone designations.",
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      beforeImage: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      features: ["High-ceiling application", "Traffic flow markings", "Safety compliance", "Durable industrial coatings"]
    },
    {
      id: 3,
      title: "Durban Manufacturing Plant",
      category: "industrial",
      type: "Manufacturing Facility",
      location: "Pinetown, Durban",
      size: "12,000 sqm",
      duration: "10 weeks",
      description: "Specialized industrial coatings for chemical processing equipment and facility structures with anti-corrosive protection.",
      image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      beforeImage: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      features: ["Chemical-resistant coatings", "High-temperature paints", "Equipment protection", "Safety compliance"]
    },
    {
      id: 4,
      title: "Pretoria Shopping Complex",
      category: "retail",
      type: "Retail Center",
      location: "Centurion, Pretoria",
      size: "8,000 sqm",
      duration: "4 weeks",
      description: "Modern retail environment with brand-aligned colors, customer-friendly spaces, and attractive storefront enhancements.",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      beforeImage: "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      features: ["Brand color schemes", "Customer experience focus", "High-traffic durability", "Modern finishes"]
    },
    {
      id: 5,
      title: "Technology Hub Office Park",
      category: "office",
      type: "Tech Campus",
      location: "Midrand, Johannesburg",
      size: "18,000 sqm",
      duration: "7 weeks",
      description: "Modern tech campus with innovative color schemes, collaborative spaces, and energy-efficient finishes.",
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      beforeImage: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      features: ["Innovative design", "Energy-efficient coatings", "Collaborative spaces", "Tech-friendly environment"]
    },
    {
      id: 6,
      title: "Automotive Parts Warehouse",
      category: "warehouse",
      type: "Automotive Storage",
      location: "Phoenix, Durban",
      size: "20,000 sqm",
      duration: "6 weeks",
      description: "Specialized warehouse coatings designed for automotive parts storage with enhanced durability and chemical resistance.",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      beforeImage: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      features: ["Chemical resistance", "Parts storage optimization", "Inventory management markings", "Climate control compatibility"]
    }
  ];

  const filteredProjects = selectedCategory === "all" 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  const stats = [
    { label: "Projects Completed", value: "1,200+" },
    { label: "Square Meters Painted", value: "2.5M+" },
    { label: "Years of Experience", value: "6+" },
    { label: "Client Satisfaction", value: "99%" }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-800 to-slate-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Commercial Painting Projects
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-8">
              Explore our portfolio of successful commercial painting projects across South Africa. 
              From office buildings to industrial facilities, see how we transform business environments.
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-bold text-yellowhats-400 mb-2">{stat.value}</div>
                  <div className="text-sm text-gray-300">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Project Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Project Portfolio</h2>
            <p className="text-lg text-slate-600 mb-8">Filter projects by category to see our expertise across different commercial sectors</p>
            
            <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="w-full">
              <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-5">
                <TabsTrigger value="all">All Projects</TabsTrigger>
                <TabsTrigger value="office">Office</TabsTrigger>
                <TabsTrigger value="warehouse">Warehouse</TabsTrigger>
                <TabsTrigger value="industrial">Industrial</TabsTrigger>
                <TabsTrigger value="retail">Retail</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <Card key={project.id} className="overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group">
                <div className="relative">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-yellowhats-500 hover:bg-yellowhats-600">
                      {project.type}
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-slate-800 mb-2">{project.title}</h3>
                  <div className="flex items-center text-slate-600 mb-4">
                    <i className="fas fa-map-marker-alt mr-2 text-yellowhats-500"></i>
                    {project.location}
                  </div>
                  
                  <p className="text-slate-600 mb-4 line-clamp-3">{project.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                    <div>
                      <span className="font-medium text-slate-800">Size:</span>
                      <div className="text-slate-600">{project.size}</div>
                    </div>
                    <div>
                      <span className="font-medium text-slate-800">Duration:</span>
                      <div className="text-slate-600">{project.duration}</div>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-medium text-slate-800 mb-2">Key Features:</h4>
                    <div className="flex flex-wrap gap-2">
                      {project.features.slice(0, 2).map((feature) => (
                        <Badge key={feature} variant="secondary" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                      {project.features.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{project.features.length - 2} more
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <Button className="w-full bg-yellowhats-500 hover:bg-yellowhats-600">
                    View Project Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Before & After Showcase */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Before & After Transformations</h2>
            <p className="text-lg text-slate-600">See the dramatic improvements our professional painting brings to commercial spaces</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {projects.slice(0, 2).map((project) => (
              <Card key={`ba-${project.id}`} className="overflow-hidden shadow-lg">
                <CardContent className="p-0">
                  <div className="grid grid-cols-2">
                    <div className="relative">
                      <img 
                        src={project.beforeImage} 
                        alt={`${project.title} - Before`}
                        className="w-full h-64 object-cover"
                      />
                      <div className="absolute bottom-4 left-4 bg-black bg-opacity-75 text-white px-3 py-1 rounded text-sm font-medium">
                        Before
                      </div>
                    </div>
                    <div className="relative">
                      <img 
                        src={project.image} 
                        alt={`${project.title} - After`}
                        className="w-full h-64 object-cover"
                      />
                      <div className="absolute bottom-4 right-4 bg-yellowhats-500 text-white px-3 py-1 rounded text-sm font-medium">
                        After
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-slate-800 mb-2">{project.title}</h3>
                    <p className="text-slate-600 mb-4">{project.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-yellowhats-600 font-medium">{project.type}</span>
                      <span className="text-slate-500 text-sm">{project.location}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">What Our Clients Say</h2>
            <p className="text-lg text-slate-600">Feedback from businesses we've transformed</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                quote: "YellowHats transformed our corporate headquarters with minimal disruption to our operations. The quality and professionalism exceeded our expectations.",
                client: "Sarah Mitchell",
                position: "Facilities Manager",
                company: "Tech Solutions SA"
              },
              {
                quote: "Their expertise in warehouse painting is unmatched. The durability of their work has saved us significant maintenance costs.",
                client: "David Chen",
                position: "Operations Director",
                company: "Logistics Pro"
              },
              {
                quote: "Professional service from start to finish. They understood our manufacturing requirements and delivered exceptional results.",
                client: "Maria Gonzalez",
                position: "Plant Manager",
                company: "Industrial Components Ltd"
              }
            ].map((testimonial, index) => (
              <Card key={index} className="shadow-lg">
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellowhats-400 mr-3">
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                      <i className="fas fa-star"></i>
                    </div>
                    <span className="text-sm text-slate-600">5/5</span>
                  </div>
                  <p className="text-slate-700 mb-6 italic">"{testimonial.quote}"</p>
                  <div>
                    <h4 className="font-semibold text-slate-800">{testimonial.client}</h4>
                    <p className="text-sm text-slate-600">{testimonial.position}</p>
                    <p className="text-sm text-yellowhats-600 font-medium">{testimonial.company}</p>
                  </div>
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
            Ready to Transform Your Commercial Space?
          </h2>
          <p className="text-xl text-white mb-8">
            Join the hundreds of businesses who have trusted YellowHats with their commercial painting needs.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-yellowhats-600 font-semibold px-8 py-4">
                Start Your Project
              </Button>
            </Link>
            <a href="tel:+27111234567">
              <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-yellowhats-600 font-semibold px-8 py-4">
                <i className="fas fa-phone mr-2"></i> Call for Consultation
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
