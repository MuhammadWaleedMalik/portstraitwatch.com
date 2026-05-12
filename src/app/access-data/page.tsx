export default function AccessDataPage() {
  const datasets = [
    {
      title: "Daily Port Calls (Global)",
      desc: "Aggregated daily arrivals and departures for over 2,000 global ports.",
      formats: ["CSV", "JSON", "API"],
      size: "2.4 GB",
      updated: "6 hours ago"
    },
    {
      title: "Chokepoint Throughput",
      desc: "Vessel counts and estimated cargo volumes for key maritime chokepoints.",
      formats: ["CSV", "Excel"],
      size: "450 MB",
      updated: "12 hours ago"
    },
    {
      title: "Economy-Level Trade Estimates",
      desc: "Nowcasted trade values and volumes by economy and region.",
      formats: ["CSV", "JSON", "API"],
      size: "820 MB",
      updated: "Daily"
    },
    {
      title: "Historical Trade Shocks (2019-2024)",
      desc: "Curated dataset of significant trade disruptions and their impacts.",
      formats: ["CSV", "PDF"],
      size: "1.1 GB",
      updated: "Monthly"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0A1A30] text-white">
      <div className="max-w-[1200px] mx-auto px-6 py-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Access Data</h1>
            <p className="text-xl text-gray-400 max-w-2xl">
              Download global maritime trade datasets and integrate our real-time data into your own workflows.
            </p>
          </div>
          <div className="flex gap-4">
            <button className="bg-[#1a365d] border border-gray-600 px-6 py-2 rounded-lg font-bold hover:bg-[#254a7c] transition-colors">
              API Documentation
            </button>
            <button className="bg-[#009ee3] px-6 py-2 rounded-lg font-bold hover:bg-[#008bc7] transition-colors">
              Request API Key
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {datasets.map((dataset, index) => (
            <div key={index} className="bg-[#0b1d35] p-8 rounded-2xl border border-gray-700 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 hover:border-[#009ee3] transition-colors group">
              <div className="flex-1">
                <h3 className="text-2xl font-bold mb-2 group-hover:text-[#009ee3] transition-colors">{dataset.title}</h3>
                <p className="text-gray-400 mb-4">{dataset.desc}</p>
                <div className="flex flex-wrap gap-3">
                  {dataset.formats.map(format => (
                    <span key={format} className="text-[10px] font-bold bg-[#1a365d] text-[#009ee3] px-3 py-1 rounded uppercase tracking-wider">
                      {format}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-col items-end gap-4 shrink-0">
                <div className="text-right">
                  <p className="text-sm text-gray-500">Size: <span className="text-gray-300 font-bold">{dataset.size}</span></p>
                  <p className="text-sm text-gray-500">Last Updated: <span className="text-gray-300 font-bold">{dataset.updated}</span></p>
                </div>
                <button className="bg-white text-[#0b1d35] px-8 py-2 rounded-full font-bold hover:bg-[#009ee3] hover:text-white transition-all transform group-hover:scale-105">
                  Download Data
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 p-12 bg-[#0b1d35]/50 rounded-3xl border border-dashed border-gray-700 text-center">
          <h2 className="text-2xl font-bold mb-4">Looking for Custom Datasets?</h2>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto">
            We provide specialized data extracts and analysis for academic institutions, 
            government agencies, and NGOs.
          </p>
          <a href="/about-us/contact" className="text-[#009ee3] font-bold hover:underline">
            Contact our data team →
          </a>
        </div>
      </div>
    </div>
  );
}
