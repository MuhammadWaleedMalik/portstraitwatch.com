// app/page.tsx
'use client';

import GlobeViewer from "./globe/page";



export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0A1A30] text-white">
      {/* Page 1: Text Content Left + Globe Right */}
      <section className="max-w-[1400px] mx-auto px-6 py-12 md:py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Left Column - Text Content */}
          <div className="flex-1 space-y-8">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#e4e8ec] mb-6 leading-tight">
                Monitoring Trade Disruptions from Space
              </h1>
              <p className="text-gray-300 text-2xl  leading-relaxed">
                PortWatch is an open platform designed to monitor and simulate disruptions to maritime trade flows. 
                The platform helps policymakers and the public assess the impact of realized and future trade shocks 
                based on real-time data sourced from the UNGP.
              </p>
            </div>

            <hr className="border-gray-200" />

            <div>
              <h2 className="text-4xl font-semibold text-[white] mb-3">
                Access Data:
              </h2>
              <p className="text-gray-200 text-2xl leading-relaxed">
                Access all data that power the PortWatch platform here.
              </p>
            </div>

            <hr className="border-gray-200" />

            <div>
              <h2 className="text-4xl font-semibold text-[white] mb-3">
                New: Economy Monitor pages
              </h2>
              <p className="text-gray-200 text- xl leading-relaxed">
                Dive into PortWatch data on portcalls, incoming and outgoing shipments at an aggregated level 
                for all economies and regions in the world. A nowcasting model of economy-level value and volume 
                trade is also available for selected economies.
              </p>
            </div>

            <hr className="border-gray-200" />

            <div>
              <h2 className="text-4xl font-semibold text-[white] mb-3">
                Global Trade Tensions page
              </h2>
              <p className="text-gray-200 text-2xl leading-relaxed">
                Dive into PortWatch data showcasing containership port calls and shipments to monitor changes 
                in maritime trade globally and for key economies.
              </p>
            </div>

            <hr className="border-gray-200" />

            <div>
              <h2 className="text-4xl font-semibold text-[white] mb-3">
                Trade Nowcast Page
              </h2>
              <p className="text-gray-200 text-2xl leading-relaxed mb-4">
                PortWatch now offers a Trade Nowcast page with a nowcasting model of global trade, based on the 
                IMF Working Paper "Nowcasting Global Trade from Space" (Arslanalp et al., 2025). It uses real-time 
                satellite data, with monthly updates and weekly revisions.
              </p>
            </div>

            <hr className="border-gray-200" />

            <div>
              <h2 className="text-2xl font-semibold text-[#0b1d35] mb-4">
                Trade Disruptions in the Strait of Hormuz
              </h2>
              <div className="bg-gradient-to-r from-[#0b1d35] to-[#1a365d] rounded-2xl p-6 text-white">
                <div className="flex items-start justify-between flex-wrap gap-4">
                  <div>
                    <h3 className="text-xl font-bold mb-2">Strait of Hormuz</h3>
                    <p className="text-gray-300 text-sm">Notable chokepoint</p>
                    <button className="mt-3 bg-[#009ee3] hover:bg-[#008bc7] px-6 py-2 rounded-full text-sm font-semibold transition">
                      Explore →
                    </button>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-[#009ee3]">25%</div>
                    <p className="text-sm text-gray-300">of Global Maritime Traded Oil</p>
                    <p className="text-xs text-gray-400 mt-2">Trade volume through affected chokepoint(s)</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Globe Viewer */}
          <div className="flex-1 lg:sticky lg:top-8 h-fit">
            <GlobeViewer 
              height={700}
              showHeader={true}
              showControls={true}
            />
          </div>
        </div>
      </section>

      {/* Page 2: Stats Cards Section */}
      <section className="bg-[#0A1A30] text-white py-16 md:py-20">
        <div className="max-w-[1400px] mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-[white] text-left mb-12">
            PortWatch in Numbers
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {/* Card 1 */}
            <div className="bg-[#0B3057] rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow group">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">⚓</div>
              <p className="text-gray-200 text-3xl">Ports & Chokepoints</p>
              <div className="text-3xl md:text-4xl font-bold text-[#009ee3] mb-2">2093</div>
            </div>

            {/* Card 2 */}
            <div className="bg-[#0B3057] rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow group">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">🚢</div>
              <p className="text-gray-200 text-3xl "># of Ships Tracked</p>
              <div className="text-3xl md:text-4xl font-bold text-[#009ee3] mb-2">95K</div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#0B3057] rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow group">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">📅</div>
              <p className="text-gray-200 text-3xl">Daily Trade Data Since</p>
              <div className="text-3xl md:text-4xl font-bold text-[#009ee3] mb-2">2019</div>
            </div>

            {/* Card 4 */}
            <div className="bg-[#0B3057] rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow group">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">🌊</div>
              <p className="text-gray-200 text-3xl" >Maritime Trade Covered</p>
              <div className="text-3xl md:text-4xl font-bold text-[#009ee3] mb-2">99%</div>
            </div>

            {/* Card 5 */}
            <div className="bg-[#0B3057] rounded-2xl shadow-lg p-6 text-center hover:shadow-xl transition-shadow group">
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform">💰</div>
              <p className="text-gray-200 text-3xl">Annual Maritime Trade Value</p>
              <div className="text-3xl md:text-4xl font-bold text-[#009ee3] mb-2">$14T</div>
            </div>
          </div>
        </div>
      </section>

      {/* Page 3: Full Width Image Section */}
      <section className="">
        <div className="max-w-[1400px] mx-auto px-0">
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