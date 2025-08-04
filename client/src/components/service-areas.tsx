export default function ServiceAreas() {
  const areas = [
    {
      city: "Johannesburg",
      areas: "Sandton, Rosebank, Midrand, Fourways"
    },
    {
      city: "Cape Town",
      areas: "CBD, Tyger Valley, Century City, Bellville"
    },
    {
      city: "Durban",
      areas: "Umhlanga, Pinetown, Westville, Phoenix"
    },
    {
      city: "Pretoria",
      areas: "Centurion, Hatfield, Menlyn, Brooklyn"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-slate-800 mb-4">
            Serving Commercial Clients Across South Africa
          </h2>
          <p className="text-xl text-slate-600">
            Premium commercial painting services in major business centers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {areas.map((area) => (
            <div key={area.city} className="text-center">
              <div className="w-20 h-20 bg-yellowhats-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-map-marker-alt text-yellowhats-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-slate-800 mb-2">{area.city}</h3>
              <p className="text-slate-600">{area.areas}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
