export default function WhyChooseUs() {
  const reasons = [
    {
      icon: "fas fa-award",
      title: "Commercial Expertise",
      description: "Specialized knowledge in commercial painting techniques, schedules, and safety requirements."
    },
    {
      icon: "fas fa-clock",
      title: "Minimal Disruption",
      description: "We work around your business schedule, including after-hours and weekend painting services."
    },
    {
      icon: "fas fa-shield-alt",
      title: "Premium Quality Materials",
      description: "Only the finest commercial-grade paints and coatings that withstand heavy traffic and harsh conditions."
    },
    {
      icon: "fas fa-handshake",
      title: "2-Year Warranty",
      description: "Comprehensive warranty on all commercial painting projects for complete peace of mind."
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-slate-800 mb-6">
              Why Choose YellowHats for Your Commercial Project?
            </h2>
            <p className="text-lg text-slate-600 mb-8">
              As South Africa's first commercial-only painting company, we understand the unique demands of business environments and deliver unmatched expertise.
            </p>

            <div className="space-y-6">
              {reasons.map((reason) => (
                <div key={reason.title} className="flex items-start">
                  <div className="w-12 h-12 bg-yellowhats-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <i className={`${reason.icon} text-yellowhats-600 text-xl`}></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-800 mb-2">{reason.title}</h3>
                    <p className="text-slate-600">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <img 
              src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600" 
              alt="Professional commercial painting team" 
              className="rounded-xl shadow-2xl w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
