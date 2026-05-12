export default function AwardsPage() {
  const awards = [
    {
      year: "2024",
      title: "Climate Innovation Award",
      organization: "World Economic Forum",
      description: "Recognized for pioneering work in monitoring the impact of climate change on maritime infrastructure.",
      icon: "🏆"
    },
    {
      year: "2023",
      title: "Digital Transformation Prize",
      organization: "International Maritime Organization",
      description: "Awarded for the development of real-time satellite AIS data integration into economic forecasting.",
      icon: "🌟"
    },
    {
      year: "2022",
      title: "Research Excellence Grant",
      organization: "Global Resilience Institute",
      description: "Supporting the development of the Spillover Simulator to understand supply chain vulnerabilities.",
      icon: "🔬"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0A1A30] text-white">
      <div className="max-w-[1000px] mx-auto px-6 py-20">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 text-center">Awards & Recognition</h1>
        <p className="text-xl text-gray-400 mb-20 text-center max-w-2xl mx-auto">
          We are proud to be recognized by leading global institutions for our 
          contribution to trade transparency and climate resilience.
        </p>

        <div className="relative border-l-2 border-gray-700 ml-6 md:ml-12 space-y-20">
          {awards.map((award, index) => (
            <div key={index} className="relative pl-12 md:pl-20 group">
              {/* Timeline dot */}
              <div className="absolute left-[-11px] top-0 w-5 h-5 rounded-full bg-[#009ee3] border-4 border-[#0A1A30] shadow-[0_0_15px_rgba(0,158,227,0.5)]"></div>
              
              <div className="bg-[#0b1d35] p-8 md:p-12 rounded-3xl border border-gray-700 hover:border-[#009ee3] transition-all transform hover:scale-[1.02] relative">
                <span className="absolute top-8 right-8 text-6xl opacity-20">{award.icon}</span>
                <span className="text-[#009ee3] text-3xl font-black mb-2 block">{award.year}</span>
                <h2 className="text-3xl font-bold mb-4">{award.title}</h2>
                <p className="text-[#009ee3] font-bold mb-6 text-lg">{award.organization}</p>
                <p className="text-gray-400 text-lg leading-relaxed max-w-xl">
                  {award.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
