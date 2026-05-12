import Link from 'next/link';

export default function ProjectPage() {
  return (
    <div className="min-h-screen bg-[#0A1A30] text-white">
      <div className="max-w-[1000px] mx-auto px-6 py-20">
        <h1 className="text-4xl md:text-6xl font-bold mb-8">The Project</h1>
        <div className="prose prose-invert prose-lg max-w-none">
          <p className="text-xl text-gray-300 leading-relaxed mb-6">
            Portstraitwatch is an open platform designed to monitor and simulate disruptions to maritime trade flows. 
            The platform helps policymakers and the public assess the impact of realized and future trade shocks 
            based on real-time data sourced from satellite AIS signals.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 my-12">
            <div className="bg-[#0b1d35] p-8 rounded-2xl border border-gray-700 shadow-xl">
              <h2 className="text-2xl font-bold text-[#009ee3] mb-4">Our Mission</h2>
              <p className="text-gray-400">
                To provide transparency and actionable insights into global maritime trade, 
                enabling better decision-making in the face of supply chain disruptions and climate change.
              </p>
            </div>
            <div className="bg-[#0b1d35] p-8 rounded-2xl border border-gray-700 shadow-xl">
              <h2 className="text-2xl font-bold text-[#009ee3] mb-4">Innovation</h2>
              <p className="text-gray-400">
                Leveraging state-of-the-art satellite data and machine learning to nowcast trade 
                volumes with unprecedented accuracy and speed.
              </p>
            </div>
          </div>

          <h2 className="text-3xl font-bold mt-12 mb-6 text-white">A Global Partnership</h2>
          <p className="text-gray-300 mb-6">
            Portstraitwatch is a collaborative initiative between the International Monetary Fund (IMF) and the 
            Environmental Change Institute at the University of Oxford. This partnership combines 
            deep economic expertise with world-class climate and infrastructure research.
          </p>

          <div className="bg-gradient-to-r from-[#009ee3]/10 to-transparent p-8 rounded-2xl border-l-4 border-[#009ee3] my-10">
            <h3 className="text-xl font-bold mb-2">Did you know?</h3>
            <p className="text-gray-400 italic">
              "Over 80% of global trade by volume is carried by sea. Disruptions at major chokepoints 
              can have immediate and significant impacts on global inflation and GDP."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
