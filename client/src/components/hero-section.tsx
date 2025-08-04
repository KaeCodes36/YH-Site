import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 text-white">
      {/* Background image with overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')`
        }}
      ></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            South Africa's Premier <span className="text-yellowhats-400">Commercial</span> Painting Company
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-200">
            Transform your commercial space with professional painting services. From offices to warehouses, we deliver excellence that reflects your business standards.
          </p>
          
          {/* Trust indicators */}
          <div className="flex items-center mb-8 space-x-6">
            <div className="flex items-center">
              <div className="flex text-yellowhats-400 mr-2">
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
                <i className="fas fa-star"></i>
              </div>
              <span className="text-sm">4.9/5 Rating</span>
            </div>
            <div className="text-sm">
              <strong>1,200+</strong> Commercial Projects
            </div>
          </div>

          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <Link href="/contact">
              <Button className="bg-yellowhats-500 hover:bg-yellowhats-600 text-white font-bold py-4 px-8 text-lg transition-all duration-300 transform hover:scale-105 shadow-xl">
                Get Free Quote
              </Button>
            </Link>
            <a href="tel:+27111234567">
              <Button variant="outline" className="border-2 border-white hover:bg-white hover:text-slate-800 text-white font-bold py-4 px-8 text-lg transition-all duration-300">
                <i className="fas fa-phone mr-2"></i> Call Now
              </Button>
            </a>
          </div>

          <p className="text-sm text-gray-300 mt-4">
            Quick response in under 24 hours
          </p>
        </div>
      </div>
    </section>
  );
}
