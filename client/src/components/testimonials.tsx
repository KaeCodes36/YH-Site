import { Card, CardContent } from "@/components/ui/card";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      position: "Facilities Manager, Johannesburg Corporate Center",
      content: "YellowHats transformed our entire office building while maintaining our business operations. Their attention to detail and professionalism exceeded our expectations. Highly recommend for any commercial project.",
      rating: 5
    },
    {
      name: "Michael van der Merwe",
      position: "Operations Director, Cape Town Logistics",
      content: "Our warehouse renovation was completed on time and within budget. The team worked around our shipping schedule and delivered exceptional results. The durability of their work is outstanding.",
      rating: 5
    },
    {
      name: "Priya Patel",
      position: "Plant Manager, Durban Manufacturing",
      content: "Professional service from start to finish. YellowHats understood our manufacturing environment requirements and used appropriate industrial coatings. Excellent project management and communication.",
      rating: 5
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">What Our Commercial Clients Say</h2>
          <p className="text-xl text-slate-600">Trusted by leading businesses across South Africa</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="shadow-lg">
              <CardContent className="p-8">
                <div className="flex items-center mb-4">
                  <div className="flex text-yellowhats-400 mr-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <i key={i} className="fas fa-star"></i>
                    ))}
                  </div>
                  <span className="text-sm text-slate-600">{testimonial.rating}/5</span>
                </div>
                <p className="text-slate-700 mb-6">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center mr-4">
                    <i className="fas fa-user text-slate-500"></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800">{testimonial.name}</h4>
                    <p className="text-sm text-slate-600">{testimonial.position}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
