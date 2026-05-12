export default function ReportsPage() {
  const reports = [
    {
      id: "R-2025-01",
      title: "Global Maritime Trade Outlook 2025",
      author: "IMF Research Department",
      date: "Jan 2025",
      tags: ["Trade", "Macroeconomics"],
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=560&fit=crop"
    },
    {
      id: "R-2024-12",
      title: "Climate Vulnerability of Global Port Infrastructure",
      author: "Oxford ECI",
      date: "Dec 2024",
      tags: ["Climate", "Infrastructure"],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=560&fit=crop"
    },
    {
      id: "R-2024-11",
      title: "The Economic Cost of Red Sea Disruptions",
      author: "Portstraitwatch Analysis Team",
      date: "Nov 2024",
      tags: ["Middle East", "Supply Chain"],
      image: "https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?w=400&h=560&fit=crop"
    },
    {
      id: "R-2024-10",
      title: "Nowcasting Global Trade from Space: Methodology Paper",
      author: "Arslanalp et al.",
      date: "Oct 2024",
      tags: ["Methodology", "AIS"],
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=560&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0A1A30] text-white">
      <div className="max-w-[1200px] mx-auto px-6 py-20">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Analytical Reports</h1>
        <p className="text-xl text-gray-400 mb-16 max-w-2xl">
          Deep-dive analysis and technical papers based on Portstraitwatch data.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reports.map((report) => (
            <div key={report.id} className="group cursor-pointer">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-4 shadow-lg border border-gray-700">
                <img 
                  src={report.image} 
                  alt={report.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                  <button className="bg-[#009ee3] text-white px-6 py-2 rounded-full font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    Download PDF
                  </button>
                </div>
              </div>
              <div className="flex gap-2 mb-2">
                {report.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold bg-[#1a365d] text-[#009ee3] px-2 py-0.5 rounded uppercase tracking-tighter">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="text-lg font-bold mb-1 group-hover:text-[#009ee3] transition-colors line-clamp-2">{report.title}</h3>
              <p className="text-sm text-gray-500">{report.author} • {report.date}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
