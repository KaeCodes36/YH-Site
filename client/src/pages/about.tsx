import { useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  useEffect(() => {
    document.title = "About YellowHats Commercial Painters - South Africa's First Commercial-Only Painting Company";
  }, []);

  const values = [
    {
      title: "Commercial Expertise",
      description: "Exclusively focused on commercial projects, we understand the unique requirements of business environments.",
      icon: "fas fa-building"
    },
    {
      title: "Quality Commitment",
      description: "We use only premium commercial-grade materials and employ skilled professionals who take pride in their work.",
      icon: "fas fa-award"
    },
    {
      title: "Safety First",
      description: "Strict adherence to workplace safety standards and comprehensive insurance coverage for peace of mind.",
      icon: "fas fa-hard-hat"
    },
    {
      title: "Reliability",
      description: "On-time project completion with minimal disruption to your business operations and schedule.",
      icon: "fas fa-clock"
    }
  ];

  const milestones = [
    {
      year: "2018",
      title: "Company Founded",
      description: "YellowHats was established as South Africa's first commercial-only painting company in Johannesburg."
    },
    {
      year: "2019",
      title: "Expansion to Cape Town",
      description: "Opened our second office to serve the Western Cape commercial market."
    },
    {
      year: "2021",
      title: "1000+ Projects Completed",
      description: "Reached the milestone of over 1,000 successful commercial painting projects."
    },
    {
      year: "2023",
      title: "National Coverage",
      description: "Expanded operations to Durban and Pretoria, providing nationwide commercial painting services."
    }
  ];

  const teamMembers = [
    {
      name: "Johan van der Merwe",
      position: "Founder & CEO",
      experience: "15 years commercial painting",
      description: "Former project manager at leading construction company, specialized in commercial coatings."
    },
    {
      name: "Sarah Mthembu",
      position: "Operations Director",
      experience: "12 years project management",
      description: "Expert in large-scale commercial project coordination and client relationship management."
    },
    {
      name: "Michael Chen",
      position: "Technical Director",
      experience: "18 years coating specialist",
      description: "Chemical engineer specializing in industrial coatings and protective paint systems."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-slate-800 to-slate-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About YellowHats Commercial Painters
            </h1>
            <p className="text-xl text-gray-200 max-w-3xl mx-auto mb-8">
              South Africa's first and only commercial-exclusive painting company, dedicated to transforming 
              business environments with professional expertise and uncompromising quality.
            </p>
            <div className="flex items-center justify-center space-x-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellowhats-400">6+</div>
                <div className="text-sm">Years of Excellence</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellowhats-400">1,200+</div>
                <div className="text-sm">Projects Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-yellowhats-400">100%</div>
                <div className="text-sm">Commercial Focus</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-slate-800 mb-6">Our Story</h2>
              <p className="text-lg text-slate-600 mb-6">
                YellowHats Commercial Painters was born from a simple observation: commercial painting 
                requires different expertise, materials, and approaches than residential work. While other 
                companies tried to do both, we saw an opportunity to specialize exclusively in commercial projects.
              </p>
              <p className="text-lg text-slate-600 mb-6">
                Founded in 2018 in Johannesburg, we pioneered the commercial-only approach in South Africa. 
                This focus allows us to deeply understand the unique challenges of business environments – 
                from working around operational schedules to meeting stringent safety requirements.
              </p>
              <p className="text-lg text-slate-600 mb-8">
                Today, we're proud to be South Africa's leading commercial painting specialist, serving 
                businesses across Johannesburg, Cape Town, Durban, and Pretoria with unmatched expertise 
                and dedication.
              </p>
              <Link href="/contact">
                <Button className="bg-yellowhats-500 hover:bg-yellowhats-600 font-semibold px-8 py-4">
                  Work With Us
                </Button>
              </Link>
            </div>
            <div>
              <img 
                src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=500"
                alt="YellowHats painting team at work"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Our Core Values</h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              These principles guide everything we do and ensure we deliver exceptional results for every client.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <Card key={value.title} className="shadow-lg hover:shadow-xl transition-shadow duration-300">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-yellowhats-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className={`${value.icon} text-yellowhats-600 text-2xl`}></i>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-3">{value.title}</h3>
                  <p className="text-slate-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Company Milestones */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Our Journey</h2>
            <p className="text-lg text-slate-600">Key milestones in our growth as South Africa's premier commercial painting company</p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-yellowhats-200 h-full"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={milestone.year} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <Card className="shadow-lg">
                      <CardContent className="p-6">
                        <div className="text-2xl font-bold text-yellowhats-600 mb-2">{milestone.year}</div>
                        <h3 className="text-xl font-semibold text-slate-800 mb-2">{milestone.title}</h3>
                        <p className="text-slate-600">{milestone.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="relative flex items-center justify-center w-12 h-12">
                    <div className="w-8 h-8 bg-yellowhats-500 rounded-full border-4 border-white shadow-lg"></div>
                  </div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Leadership Team</h2>
            <p className="text-lg text-slate-600">Meet the experienced professionals leading YellowHats</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <Card key={member.name} className="shadow-lg">
                <CardContent className="p-8 text-center">
                  <div className="w-24 h-24 bg-slate-200 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-user text-slate-500 text-3xl"></i>
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-1">{member.name}</h3>
                  <div className="text-yellowhats-600 font-medium mb-2">{member.position}</div>
                  <div className="text-sm text-slate-500 mb-4">{member.experience}</div>
                  <p className="text-slate-600">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Commercial-Only */}
      <section className="py-16 bg-yellowhats-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-white">
            <h2 className="text-3xl font-bold mb-6">Why Commercial-Only Matters</h2>
            <p className="text-xl mb-8 max-w-4xl mx-auto">
              By focusing exclusively on commercial projects, we've developed unparalleled expertise 
              in business environments, safety protocols, specialized coatings, and project management 
              that residential painters simply can't match.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: "Specialized Training", description: "Our team is trained exclusively in commercial techniques and safety protocols." },
                { title: "Business Understanding", description: "We understand the unique challenges and requirements of commercial environments." },
                { title: "Professional Materials", description: "We use only commercial-grade paints and coatings designed for business use." },
                { title: "Compliance Expertise", description: "Deep knowledge of commercial building codes and safety regulations." }
              ].map((item) => (
                <div key={item.title} className="text-center">
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm opacity-90">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-800 mb-4">Ready to Experience the YellowHats Difference?</h2>
          <p className="text-xl text-slate-600 mb-8">
            Join over 1,200 satisfied commercial clients who have transformed their business environments with our expertise.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Link href="/contact">
              <Button size="lg" className="bg-yellowhats-500 hover:bg-yellowhats-600 font-semibold px-8 py-4">
                Get Your Free Quote
              </Button>
            </Link>
            <Link href="/projects">
              <Button size="lg" variant="outline" className="border-2 border-yellowhats-500 text-yellowhats-600 hover:bg-yellowhats-50 font-semibold px-8 py-4">
                View Our Work
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
