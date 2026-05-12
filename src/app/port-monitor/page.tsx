'use client';

import { useState } from 'react';
import GlobeViewer from "../globe/page";

export default function PortMonitorPage() {
  const [selectedEconomy, setSelectedEconomy] = useState('All');
  const [selectedIndustry, setSelectedIndustry] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('imports');

  // Port data based on your provided table
  const portsData = [
    { name: "Aqaba", economy: "Jordan", industry: "Mineral Products", imports: 100, exports: 100 },
    { name: "Acajutla", economy: "El Salvador", industry: "Vegetable Products", imports: 100, exports: 100 },
    { name: "Anguilla", economy: "Anguilla", industry: "Animal & Animal Products", imports: 100, exports: 100 },
    { name: "Marigot", economy: "Saint Martin", industry: "Mineral Products", imports: 100, exports: 100 },
    { name: "Baku Port", economy: "Azerbaijan", industry: "Mineral Products", imports: 100, exports: 100 },
    { name: "Avatiu", economy: "Cook Islands", industry: "—", imports: 100, exports: 100 },
    { name: "Apia", economy: "Samoa", industry: "Mineral Products", imports: 100, exports: 100 },
    { name: "Apra Harbor", economy: "Guam", industry: "Wood & Wood Products", imports: 100, exports: 100 },
    { name: "Banjul", economy: "The Gambia", industry: "Mineral Products", imports: 100, exports: 100 },
    { name: "Georgetown", economy: "Cayman Islands", industry: "Mineral Products", imports: 100, exports: 100 },
    { name: "Kingstown", economy: "St. Vincent and the Grenadines", industry: "Vegetable Products", imports: 100, exports: 100 },
    { name: "Gustavia", economy: "Saint-Barthélemy", industry: "—", imports: 100, exports: 100 },
    { name: "Hong Kong", economy: "Hong Kong SAR", industry: "Mineral Products", imports: 100, exports: 100 },
    { name: "Sihanoukville (Kompong Som)", economy: "Cambodia", industry: "Mineral Products", imports: 100, exports: 100 },
    { name: "Koper", economy: "Slovenia", industry: "Mineral Products", imports: 100, exports: 100 },
    { name: "Malakal", economy: "Palau", industry: "—", imports: 100, exports: 100 },
  ];

  // Get unique economies for filter
  const economies = ['All', ...new Set(portsData.map(p => p.economy))];
  const industries = ['All', ...new Set(portsData.filter(p => p.industry !== '—').map(p => p.industry))];

  // Filter and search logic
  const filteredPorts = portsData.filter(port => {
    const matchesEconomy = selectedEconomy === 'All' || port.economy === selectedEconomy;
    const matchesIndustry = selectedIndustry === 'All' || port.industry === selectedIndustry;
    const matchesSearch = port.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          port.economy.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesEconomy && matchesIndustry && matchesSearch;
  });

  // Sort logic
  const sortedPorts = [...filteredPorts].sort((a, b) => {
    if (sortBy === 'imports') return b.imports - a.imports;
    if (sortBy === 'exports') return b.exports - a.exports;
    return a.name.localeCompare(b.name);
  });

  return (
    <div className="min-h-screen bg-[#0A1A30] text-white">
      {/* Page 1: Hero Section with Globe */}
      <section className="max-w-[1400px] mx-auto px-6 py-12 md:py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Left Column - Text Content */}
          <div className="flex-1 space-y-6 text-center">
            <div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                Port Monitor
              </h1>
              <p className="text-gray-300 text-xl md:text-2xl leading-relaxed">
                Using satellite-based vessel data from the UN Global Platform, this monitor provides real-time 
                indicators of port and trade activity for 2065 ports and 28 chokepoints around the world.
              </p>
            </div>
          </div>

      
        </div>
      </section>

      {/* Page 2: Filter and Data Table Section */}
      <section className="bg-[#0A1A30] py-8 md:py-12">
        <div className="max-w-[1400px] mx-auto px-6">
          {/* Filter Controls */}
          <div className="bg-[#0B3057] rounded-2xl p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Filter by Economy</label>
                <select
                  value={selectedEconomy}
                  onChange={(e) => setSelectedEconomy(e.target.value)}
                  className="w-full bg-[#0A1A30] border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#009ee3]"
                >
                  {economies.map(eco => (
                    <option key={eco} value={eco}>{eco}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Filter by Top Traded Industry</label>
                <select
                  value={selectedIndustry}
                  onChange={(e) => setSelectedIndustry(e.target.value)}
                  className="w-full bg-[#0A1A30] border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#009ee3]"
                >
                  {industries.map(ind => (
                    <option key={ind} value={ind}>{ind === '—' ? '-' : ind}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Search</label>
                <input
                  type="text"
                  placeholder="Search by port or economy..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-[#0A1A30] border border-gray-600 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-[#009ee3]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Sort by Import Share</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-[#0A1A30] border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#009ee3]"
                >
                  <option value="imports">Highest Imports</option>
                  <option value="exports">Highest Exports</option>
                  <option value="name">Port Name (A-Z)</option>
                </select>
              </div>
              <div className="flex items-end">
                <button
                  onClick={() => {
                    setSelectedEconomy('All');
                    setSelectedIndustry('All');
                    setSearchTerm('');
                    setSortBy('imports');
                  }}
                  className="bg-[#009ee3] hover:bg-[#008bc7] px-6 py-2 rounded-lg font-semibold transition"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          </div>

          {/* Data Table */}
          <div className="bg-[#0A1A30] rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#0A1A30] border-b border-gray-700">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">NAME</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">ECONOMY</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">TOP TRADED INDUSTRY</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-300" colSpan={2}>
                      SHARE OF ECONOMY'S MARITIME TRADE
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-300">ACTIONS</th>
                  </tr>
                  <tr className="bg-[#0A1A30] border-b border-gray-700">
                    <th colSpan={3}></th>
                    <th className="px-4 py-2 text-center text-xs font-semibold text-[#009ee3]">Imports</th>
                    <th className="px-4 py-2 text-center text-xs font-semibold text-[#009ee3]">Exports</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {sortedPorts.map((port, idx) => (
                    <tr key={idx} className="border-b border-gray-700 hover:bg-[#035a7e] transition">
                      <td className="px-6 py-4 font-medium">{port.name}</td>
                      <td className="px-6 py-4">{port.economy}</td>
                      <td className="px-6 py-4">{port.industry}</td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <span className="font-bold text-[#009ee3]">{port.imports}%</span>
                          <div className="w-16 bg-gray-700 rounded-full h-2">
                            <div className="bg-[#009ee3] h-2 rounded-full" style={{ width: `${port.imports}%` }}></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <span className="font-bold text-[#009ee3]">{port.exports}%</span>
                          <div className="w-16 bg-gray-700 rounded-full h-2">
                            <div className="bg-[#009ee3] h-2 rounded-full" style={{ width: `${port.exports}%` }}></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button className="bg-[#009ee3] hover:bg-[#008bc7] px-4 py-1 rounded-lg text-sm font-semibold transition">
                          Port Page →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Table Footer */}
            <div className="bg-[#0A1A30] px-6 py-4 text-center border-t border-gray-700">
              <p className="text-gray-400 text-sm">Press TAB to continue</p>
            </div>
          </div>
        </div>
      </section>

      {/* Page 3: Full Width Image Section */}
      <section className="py-16">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="/1.png"
              alt="Maritime trade visualization - Global shipping routes and port activity"
              className="w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
          <p className="text-center text-gray-400 text-sm mt-4">
            Global maritime trade routes visualized through satellite data
          </p>
        </div>
      </section>
    </div>
  );
}