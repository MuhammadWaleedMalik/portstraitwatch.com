export default function IMFPage() {
  return (
    <div className="min-h-screen bg-[#0A1A30] text-white">
      <div className="max-w-[1000px] mx-auto px-6 py-20">
        <div className="flex flex-col items-center text-center mb-16">
          <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mb-8 p-4 shadow-[0_0_50px_rgba(255,255,255,0.2)]">
            <img src="https://www.imf.org/assets/imf/images/logos/imf-seal.svg" alt="IMF Seal" className="w-full h-full" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6">International Monetary Fund</h1>
          <p className="text-2xl text-[#009ee3] font-bold mb-8">Strategic Partner & Data Contributor</p>
          <div className="w-24 h-1 bg-[#009ee3] mb-12"></div>
        </div>

        <div className="prose prose-invert prose-lg max-w-none">
          <p className="text-xl text-gray-300 leading-relaxed mb-8">
            The International Monetary Fund (IMF) is a core partner in the Portstraitwatch initiative. 
            Through this partnership, the IMF provides economic expertise, analytical oversight, and 
            integration with global economic surveillance frameworks.
          </p>

          <h2 className="text-3xl font-bold mt-16 mb-8 text-white">Role in Portstraitwatch</h2>
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <div className="bg-[#0b1d35] p-8 rounded-2xl border border-gray-700">
              <h3 className="text-xl font-bold text-[#009ee3] mb-4">Economic Surveillance</h3>
              <p className="text-gray-400 text-sm">
                The IMF uses Portstraitwatch data to monitor trade-related risks to global economic 
                stability and to provide early warnings of supply chain disruptions.
              </p>
            </div>
            <div className="bg-[#0b1d35] p-8 rounded-2xl border border-gray-700">
              <h3 className="text-xl font-bold text-[#009ee3] mb-4">Capacity Development</h3>
              <p className="text-gray-400 text-sm">
                Supporting member countries in understanding and utilizing high-frequency trade 
                data for better domestic economic policy making.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-bold mb-8 text-white">Key Publications</h2>
          <ul className="space-y-6 list-none p-0">
            {[
              "World Economic Outlook: Trade in the Digital Age",
              "Working Paper: Nowcasting Global Trade from Space",
              "Policy Note: Maritime Resilience and Economic Stability"
            ].map(pub => (
              <li key={pub} className="bg-[#1a365d] p-6 rounded-xl border-l-4 border-[#009ee3] flex justify-between items-center group cursor-pointer hover:bg-[#254a7c] transition-colors">
                <span className="font-bold text-white">{pub}</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#009ee3] group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-24 text-center">
          <p className="text-gray-500 text-sm mb-4">For more information about the IMF's work on trade and statistics:</p>
          <a href="https://www.imf.org" target="_blank" rel="noopener noreferrer" className="bg-[#009ee3] text-white px-10 py-4 rounded-full font-bold hover:bg-[#008bc7] transition-all inline-block">
            Visit IMF.org
          </a>
        </div>
      </div>
    </div>
  );
}
