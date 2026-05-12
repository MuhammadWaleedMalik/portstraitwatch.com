'use client';

import { useState } from 'react';
import Image from 'next/image';

export default function SpilloverSimulatorPage() {
  const [selectedCountry, setSelectedCountry] = useState('All');
  const [selectedPort, setSelectedPort] = useState('All');
  const [isSimulating, setIsSimulating] = useState(false);

  // Sample data for countries and ports
  const countries = [
    'All',
    'United States',
    'China',
    'Germany',
    'Japan',
    'United Kingdom',
    'France',
    'Netherlands',
    'Singapore',
    'South Korea',
    'Australia',
    'Brazil',
    'India',
    'Canada',
    'Italy',
    'Spain',
    'Belgium',
    'Malaysia',
    'Thailand',
    'Vietnam',
  ];

  const ports = [
    'All',
    'Shanghai Port',
    'Singapore Port',
    'Ningbo-Zhoushan Port',
    'Rotterdam Port',
    'Los Angeles Port',
    'Long Beach Port',
    'Antwerp Port',
    'Hamburg Port',
    'Dubai Port',
    'Hong Kong Port',
    'Busan Port',
    'Tianjin Port',
    'Guangzhou Port',
    'Qingdao Port',
    'New York/New Jersey Port',
    'Valencia Port',
    'Bremerhaven Port',
    'Tokyo Port',
    'Yokohama Port',
    'Kobe Port',
  ];

  const handleSimulation = () => {
    setIsSimulating(true);
    // Simulate loading
    setTimeout(() => {
      setIsSimulating(false);
      // Here you would navigate to results page or show results
      alert(`Simulation running for ${selectedPort !== 'All' ? selectedPort : 'all ports'} in ${selectedCountry !== 'All' ? selectedCountry : 'all countries'}`);
    }, 1500);
  };

  return (
    <div className="min-h-screen relative">
      {/* Background Image */}
      <div 
        className="fixed inset-0 z-0"
        style={{
          backgroundImage: 'url("/spillover-bg.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        }}
      >
        {/* Dark Overlay for better text readability */}
        <div className="absolute inset-0 bg-[#0A1A30]/85 backdrop-blur-sm"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center py-16 md:py-20 px-6">
        
        {/* Main Card */}
        <div className="max-w-[900px] w-full mx-auto">
          
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
              Spillover Simulator
            </h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Visualize the potential spillover effects of port disruptions on trading partners
            </p>
          </div>

          {/* Form Card */}
          <div className="bg-[#0B3057]/90 backdrop-blur-md rounded-2xl shadow-2xl p-6 md:p-8 lg:p-10 border border-white/10">
            
            {/* Country and Port Selection - Side by Side */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Country Select */}
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  country is
                </label>
                <div className="relative">
                  <select
                    value={selectedCountry}
                    onChange={(e) => setSelectedCountry(e.target.value)}
                    className="w-full bg-[#0A1A30] border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#009ee3] appearance-none cursor-pointer"
                  >
                    {countries.map(country => (
                      <option key={country} value={country}>{country}</option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                <p className="text-gray-500 text-xs mt-1 ml-1">Economy (Optional)</p>
              </div>

              {/* Port Select */}
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  portname is
                </label>
                <div className="relative">
                  <select
                    value={selectedPort}
                    onChange={(e) => setSelectedPort(e.target.value)}
                    className="w-full bg-[#0A1A30] border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#009ee3] appearance-none cursor-pointer"
                  >
                    {ports.map(port => (
                      <option key={port} value={port}>{port}</option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                <p className="text-gray-500 text-xs mt-1 ml-1">Port</p>
              </div>
            </div>

            {/* Run Simulation Button */}
            <div className="flex justify-center mb-8">
              <button
                onClick={handleSimulation}
                disabled={isSimulating}
                className="bg-[#009ee3] hover:bg-[#008bc7] text-white font-bold py-3 px-10 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-[#009ee3]/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isSimulating ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    SIMULATING...
                  </span>
                ) : (
                  'RUN SIMULATION →'
                )}
              </button>
            </div>

            {/* Info Sections */}
            <div className="space-y-6 text-gray-300">
              {/* Info Block 1 */}
              <div className="bg-[#0A1A30]/50 rounded-xl p-5 border-l-4 border-[#009ee3]">
                <p className="leading-relaxed">
                  This tool allows users to visualize the estimated spillover effects of a disruption to a particular port. 
                  Select a port from the drop-down menu above and click <span className="text-[#009ee3] font-semibold">"RUN SIMULATION"</span>.
                </p>
              </div>

              {/* Info Block 2 */}
              <div className="bg-[#0A1A30]/50 rounded-xl p-5 border-l-4 border-[#009ee3]">
                <p className="leading-relaxed">
                  On the next page, you will be able to adjust the disruption duration <span className="text-white font-medium">(the default is 30 days)</span>, 
                  which is used to scale the output of this simulation (linearly).
                </p>
              </div>

              {/* Info Block 3 */}
              <div className="bg-[#0A1A30]/50 rounded-xl p-5 border-l-4 border-[#009ee3]">
                <p className="leading-relaxed">
                  The simulator offers three different visualizations, which distinguish the spillover impacts on:
                </p>
                <ul className="mt-3 space-y-2 ml-4">
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-[#009ee3] rounded-full"></span>
                    <span className="text-white">🌊 Maritime transport network</span>
                    <span className="text-gray-400 text-sm">(port-level exposures)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-[#00c8a0] rounded-full"></span>
                    <span className="text-white">🏢 Trading partners</span>
                    <span className="text-gray-400 text-sm">(country-level exposures)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-2 h-2 bg-[#ff9800] rounded-full"></span>
                    <span className="text-white">🔗 Supply chain network</span>
                    <span className="text-gray-400 text-sm">(industry-level exposures)</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Page 3: Full Width Image Section */}
      <section className="relative z-10 py-16 bg-[#0A1A30]/90">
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