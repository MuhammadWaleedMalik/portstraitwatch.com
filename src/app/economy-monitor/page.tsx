'use client';

import { useState } from 'react';

export default function EconomyMonitorPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [selectedRegion, setSelectedRegion] = useState('All');

  // Economy data based on your provided table
  const economiesData = [
    { name: "French Guiana", vessels: 223, region: "South America" },
    { name: "French Polynesia", vessels: 609, region: "Oceania" },
    { name: "Gabon", vessels: 793, region: "Africa" },
    { name: "Georgia", vessels: 1449, region: "Asia" },
    { name: "Germany", vessels: 26373, region: "Europe" },
    { name: "Ghana", vessels: 1852, region: "Africa" },
    { name: "Gibraltar", vessels: 838, region: "Europe" },
    { name: "Greece", vessels: 15170, region: "Europe" },
    { name: "Grenada", vessels: 364, region: "North America" },
    { name: "Guadeloupe", vessels: 712, region: "North America" },
    { name: "Guam", vessels: 311, region: "Oceania" },
    { name: "Guatemala", vessels: 2668, region: "North America" },
    { name: "Guinea", vessels: 1243, region: "Africa" },
    { name: "Guinea-Bissau", vessels: 169, region: "Africa" },
    { name: "Guyana", vessels: 1557, region: "South America" },
    { name: "Haiti", vessels: 792, region: "North America" },
    { name: "Honduras", vessels: 1668, region: "North America" },
    { name: "Hong Kong SAR", vessels: 16297, region: "Asia" },
    { name: "Iceland", vessels: 931, region: "Europe" },
    { name: "India", vessels: 30415, region: "Asia" },
    { name: "Indonesia", vessels: 68574, region: "Asia" },
    { name: "Iraq", vessels: 1948, region: "Asia" },
    { name: "Ireland", vessels: 4780, region: "Europe" },
    { name: "Israel", vessels: 5117, region: "Asia" },
    { name: "Italy", vessels: 30537, region: "Europe" },
    { name: "Jamaica", vessels: 2998, region: "North America" },
    { name: "Japan", vessels: 291628, region: "Asia" },
    { name: "Jordan", vessels: 950, region: "Asia" },
    { name: "Kazakhstan", vessels: 1066, region: "Asia" },
    { name: "Kenya", vessels: 1571, region: "Africa" },
    { name: "Kiribati", vessels: 66, region: "Oceania" },
    { name: "Korea", vessels: 63084, region: "Asia" },
    { name: "Kuwait", vessels: 2480, region: "Asia" },
    { name: "Latvia", vessels: 4490, region: "Europe" },
    { name: "Lebanon", vessels: 2130, region: "Asia" },
    { name: "Liberia", vessels: 377, region: "Africa" },
    { name: "Libya", vessels: 2553, region: "Africa" },
    { name: "Lithuania", vessels: 3524, region: "Europe" },
    { name: "Macao SAR", vessels: 315, region: "Asia" },
    { name: "Madagascar", vessels: 696, region: "Africa" },
    { name: "Malaysia", vessels: 35332, region: "Asia" },
    { name: "Maldives", vessels: 611, region: "Asia" },
    { name: "Malta", vessels: 3828, region: "Europe" },
    { name: "Marshall Islands", vessels: 130, region: "Oceania" },
    { name: "Martinique", vessels: 585, region: "North America" },
    { name: "Mauritania", vessels: 838, region: "Africa" },
    { name: "Mauritius", vessels: 922, region: "Africa" },
    { name: "Mayotte", vessels: 131, region: "Africa" },
    { name: "Mexico", vessels: 12937, region: "North America" },
    { name: "Micronesia", vessels: 201, region: "Oceania" },
  ];

  // Get unique regions for filter
  const regions = ['All', ...new Set(economiesData.map(e => e.region))];

  // Filter and search logic
  const filteredEconomies = economiesData.filter(economy => {
    const matchesRegion = selectedRegion === 'All' || economy.region === selectedRegion;
    const matchesSearch = economy.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  // Sort logic
  const sortedEconomies = [...filteredEconomies].sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'vessels') return b.vessels - a.vessels;
    return a.name.localeCompare(b.name);
  });

  // Format number with commas
  const formatNumber = (num: number) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  return (
    <div className="min-h-screen bg-[#0A1A30] text-white">
      {/* Page 1: Hero Section */}
      <section className="max-w-[1400px] mx-auto px-6 py-12 md:py-16 lg:py-20">
        <div className="flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Economy Monitor
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-3xl leading-relaxed">
            Dive into PortWatch data on portcalls, incoming and outgoing shipments at an aggregated level 
            for all economies and regions in the world. A nowcasting model of economy-level value and volume 
            trade is also available for selected economies.
          </p>
        </div>
      </section>

      {/* Page 2: Filter and Data Table Section */}
      <section className="bg-[#0A1A30] py-8 md:py-12">
        <div className="max-w-[1400px] mx-auto px-6">
          {/* Navigation Tabs */}
          <div className="flex flex-wrap gap-4 mb-8 border-b border-gray-700 pb-4">
            <button className="text-[#009ee3] border-b-2 border-[#009ee3] pb-2 font-semibold">
              ECONOMIES
            </button>
            <button className="text-gray-400 hover:text-white pb-2 transition">
              REGIONS
            </button>
            <button className="text-gray-400 hover:text-white pb-2 transition">
              WORLD
            </button>
          </div>

          {/* Filter Controls */}
          <div className="bg-[#0B3057] rounded-2xl p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Filter by Region</label>
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="w-full bg-[#0A1A30] border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#009ee3]"
                >
                  {regions.map(region => (
                    <option key={region} value={region}>{region}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Search</label>
                <input
                  type="text"
                  placeholder="Search by economy name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-[#0A1A30] border border-gray-600 rounded-lg px-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-[#009ee3]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Sort by</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-[#0A1A30] border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-[#009ee3]"
                >
                  <option value="name">Name (A-Z)</option>
                  <option value="vessels">Highest Vessel Count</option>
                </select>
              </div>
            </div>
          </div>

          {/* Info Card about Vessel Count */}
          <div className="bg-[#0A1A30] border border-[#009ee3]/30 rounded-xl p-4 mb-6">
            <p className="text-gray-300 text-sm">
              <span className="font-bold text-[#009ee3]">ECONOMY → AVERAGE VESSELS COUNT, ANNUAL:</span> Average Vessel Count: Annual average of AIS-derived port call counts across all ports within a country, calculated for the period 2019–2025.
            </p>
          </div>

          {/* Data Table */}
          <div className="bg-[#0A1A30] rounded-2xl overflow-hidden border border-gray-700">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#0B3057] border-b border-gray-700">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-200">ECONOMY</th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-gray-200">
                      AVERAGE VESSELS COUNT, ANNUAL
                    </th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-200">ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedEconomies.map((economy, idx) => (
                    <tr 
                      key={idx} 
                      className="border-b border-gray-700 hover:bg-[#035a7e] transition cursor-pointer"
                    >
                      <td className="px-6 py-4 font-medium text-white">
                        {economy.name}
                        <span className="ml-2 text-xs text-gray-400">({economy.region})</span>
                      </td>
                      <td className="px-6 py-4 text-right font-mono text-lg font-bold text-[#009ee3]">
                        {formatNumber(economy.vessels)}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <button className="bg-[#009ee3] hover:bg-[#008bc7] px-4 py-1.5 rounded-lg text-sm font-semibold transition">
                          Economy Page →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Results Summary and Footer */}
            <div className="bg-[#0A1A30] px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-gray-700">
              <p className="text-gray-400 text-sm">
                Showing {sortedEconomies.length} of {economiesData.length} economies
              </p>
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