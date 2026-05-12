'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function TradeNowcastPage() {
  const [sortBy, setSortBy] = useState('date');
  const [selectedDisruption, setSelectedDisruption] = useState(null);

  // Disruptions data based on your provided list
  const disruptionsData = [
    { name: "Trade Disruptions in the Strait of Hormuz", type: "Geopolitical", date: "2025-04-15", status: "active" },
    { name: "Tropical Cyclone FUNG-WONG-25", type: "Cyclone", date: "2025-04-10", status: "recent" },
    { name: "Tropical Cyclone KALMAEGI-25", type: "Cyclone", date: "2025-04-05", status: "recent" },
    { name: "Tropical Cyclone MELISSA-25", type: "Cyclone", date: "2025-04-01", status: "recent" },
    { name: "Tropical Cyclone MATMO-25", type: "Cyclone", date: "2025-03-28", status: "recent" },
    { name: "Earthquake in Philippines", type: "Earthquake", date: "2025-03-25", status: "recent" },
    { name: "Tropical Cyclone BUALOI-25", type: "Cyclone", date: "2025-03-20", status: "recent" },
    { name: "Flood in China", type: "Flood", date: "2025-03-15", status: "active" },
    { name: "Tropical Cyclone RAGASA-25", type: "Cyclone", date: "2025-03-10", status: "recent" },
    { name: "Tropical Cyclone KAJIKI-25", type: "Cyclone", date: "2025-03-05", status: "recent" },
    { name: "Tropical Cyclone JUDE-25", type: "Cyclone", date: "2025-02-28", status: "recent" },
    { name: "Tropical Cyclone GARANCE-25", type: "Cyclone", date: "2025-02-25", status: "recent" },
    { name: "Earthquake in Vanuatu", type: "Earthquake", date: "2025-02-20", status: "recent" },
    { name: "Tropical Cyclone CHIDO-25", type: "Cyclone", date: "2025-02-15", status: "recent" },
    { name: "Tropical Cyclone KONG-REY-24", type: "Cyclone", date: "2024-12-20", status: "past" },
    { name: "Tropical Cyclone DANA-24", type: "Cyclone", date: "2024-12-15", status: "past" },
  ];

  // Sort logic
  const sortedDisruptions = [...disruptionsData].sort((a, b) => {
    if (sortBy === 'date') return new Date(b.date).getTime() - new Date(a.date).getTime();
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  // Get icon based on disruption type
  const getDisruptionIcon = (type: string) => {
    switch(type) {
      case 'Cyclone': return '🌀';
      case 'Earthquake': return '🌋';
      case 'Flood': return '🌊';
      case 'Geopolitical': return '⚔️';
      default: return '⚠️';
    }
  };

  return (
    <div className="min-h-screen bg-[#0A1A30] text-white">
      {/* Page 1: Hero Section with Description */}
      <section className="max-w-[1400px] mx-auto px-6 py-12 md:py-16 lg:py-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Trade Nowcast
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-4xl mx-auto leading-relaxed">
            PortWatch now offers a Trade Nowcast page with a nowcasting model of global trade, based on the 
            IMF Working Paper "Nowcasting Global Trade from Space" (Arslanalp et al., 2025). It uses real-time 
            satellite data, with monthly updates and weekly revisions.
          </p>
        </div>
      </section>

      {/* Page 2: Map + Disruptions List */}
      <section className="bg-[#0A1A30] py-8 md:py-12">
        <div className="max-w-[1400px] mx-auto px-6">
          {/* Section Title */}
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
            Areas Affected by Current and Recent Trade Disruptions
          </h2>
          <p className="text-gray-300 mb-8 leading-relaxed">
            This map visualizes the most recent disruptions (recorded since 2021) and the ports disrupted. 
            <span className="text-[#009ee3] ml-1 cursor-pointer hover:underline">Access the data here for the full list.</span>
          </p>
          <p className="text-gray-400 text-sm mb-8">
            Click on a disaster icon to view it on the map or on the disruption page to view more details 
            about the impact on port activity and potential spillovers.
          </p>

          {/* Two Column Layout: Map Left | List Right */}
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left Column - Map Image */}
            <div className="flex-1">
              <div className="bg-[#0B3057] rounded-2xl overflow-hidden shadow-xl">
                {/* Map Container */}
                <div className="relative bg-[#0A1A30] p-4">
                  <img 
                    src="/2.png"
                    alt="Global map showing trade disruptions and affected areas"
                    className="w-full h-auto rounded-lg"
                    onError={(e) => {
                      // Fallback if image doesn't exist
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1589519160732-57fc498494f8?w=800&h=600&fit=crop";
                    }}
                  />
                  
                  {/* Map Overlay Icons - Simulated disaster locations */}
                  <div className="absolute top-1/4 left-1/3 animate-pulse">
                    <div className="relative">
                      <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white text-sm animate-bounce cursor-pointer hover:scale-110 transition">
                        🌀
                      </div>
                      <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap bg-black/70 text-white text-[10px] px-2 py-0.5 rounded-full">
                        Cyclone
                      </div>
                    </div>
                  </div>
                  <div className="absolute top-1/2 right-1/4 animate-pulse delay-300">
                    <div className="relative">
                      <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center text-white text-sm animate-bounce cursor-pointer hover:scale-110 transition">
                        🌋
                      </div>
                      <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap bg-black/70 text-white text-[10px] px-2 py-0.5 rounded-full">
                        Earthquake
                      </div>
                    </div>
                  </div>
                  <div className="absolute bottom-1/3 left-1/2 animate-pulse delay-700">
                    <div className="relative">
                      <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white text-sm animate-bounce cursor-pointer hover:scale-110 transition">
                        🌊
                      </div>
                      <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 whitespace-nowrap bg-black/70 text-white text-[10px] px-2 py-0.5 rounded-full">
                        Flood
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Map Attribution */}
                <div className="bg-[#0A1A30] px-4 py-3 border-t border-gray-700">
                  <p className="text-gray-400 text-xs">
                    Esri, Vantar, Earthstar Geographics, and the GIS User Community | Esri, TomTom, FAO, NOAA, USGS
                  </p>
                  <p className="text-gray-500 text-xs mt-1">Powered by Esri</p>
                </div>
              </div>
            </div>

            {/* Right Column - Disruptions List */}
            <div className="flex-1">
              <div className="bg-[#0B3057] rounded-2xl overflow-hidden">
                {/* List Header */}
                <div className="bg-[#0A1A30] px-6 py-4 border-b border-gray-700 flex justify-between items-center">
                  <div className="flex items-center gap-4">
                    <span className="text-gray-400 text-sm">Press TAB to continue</span>
                  </div>
                  <div>
                    <label className="text-sm text-gray-300 mr-2">Sort By:</label>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="bg-[#0B3057] border border-gray-600 rounded-lg px-3 py-1 text-white text-sm focus:outline-none focus:border-[#009ee3]"
                    >
                      <option value="date">Date (Newest First)</option>
                      <option value="name">Name (A-Z)</option>
                    </select>
                  </div>
                </div>

                {/* List Items */}
                <div className="max-h-[600px] overflow-y-auto">
                  {sortedDisruptions.map((disruption, idx) => (
                    <div
                      key={idx}
                      className="border-b border-gray-700 hover:bg-[#035a7e] transition cursor-pointer"
                    >
                      <div className="px-6 py-4 flex justify-between items-center">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <span className="text-2xl">{getDisruptionIcon(disruption.type)}</span>
                            <span className="font-semibold text-white">{disruption.name}</span>
                            {disruption.status === 'active' && (
                              <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full animate-pulse">
                                ACTIVE
                              </span>
                            )}
                          </div>
                          <div className="flex gap-4 text-sm text-gray-400 ml-11">
                            <span>{disruption.type}</span>
                            <span>{formatDate(disruption.date)}</span>
                          </div>
                        </div>
                        <button className="bg-[#009ee3] hover:bg-[#008bc7] px-4 py-2 rounded-lg text-sm font-semibold transition whitespace-nowrap ml-4">
                          Disruption Page →
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* List Footer */}
                <div className="bg-[#0A1A30] px-6 py-4 border-t border-gray-700 flex justify-between items-center">
                  <p className="text-gray-400 text-sm">
                    Results updated • {sortedDisruptions.length} disruptions
                  </p>
                  <p className="text-gray-400 text-sm">List item • Press TAB to continue</p>
                </div>
              </div>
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