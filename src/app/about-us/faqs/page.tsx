export default function FAQsPage() {
  const faqs = [
    {
      q: "Where does the data come from?",
      a: "Portstraitwatch sources its primary data from satellite-based Automatic Identification System (AIS) signals, providing real-time information on vessel locations, speeds, and drafts globally."
    },
    {
      q: "How often is the platform updated?",
      a: "The underlying data is processed in real-time. The Port Monitor and Economy Monitor dashboards are typically updated daily, with a slight delay for data verification and cleaning."
    },
    {
      q: "What is the difference between a port and a chokepoint?",
      a: "Ports are locations where vessels load or unload cargo. Chokepoints are narrow maritime passages (like the Suez Canal or Strait of Hormuz) that are critical for global trade flows."
    },
    {
      q: "Can I download the raw data?",
      a: "Yes, aggregate data is available for download on our 'Access Data' page. Researchers can request access to more granular datasets for academic purposes."
    },
    {
      q: "How does the spillover simulator work?",
      a: "The simulator uses a global trade network model to estimate how a disruption in one port or chokepoint cascades through the global supply chain, affecting other ports and end-consumers."
    },
    {
      q: "Is Portstraitwatch free to use?",
      a: "Yes, the public platform is free for everyone to use as part of our commitment to transparency in global economic monitoring."
    }
  ];

  return (
    <div className="min-h-screen bg-[#0A1A30] text-white">
      <div className="max-w-[900px] mx-auto px-6 py-20">
        <h1 className="text-4xl md:text-6xl font-bold mb-4 text-center">FAQs</h1>
        <p className="text-xl text-gray-400 mb-16 text-center">
          Everything you need to know about the platform and our data.
        </p>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-[#0b1d35] border border-gray-700 rounded-2xl p-8 hover:border-[#009ee3] transition-colors group">
              <h3 className="text-xl font-bold text-white mb-4 flex items-start gap-4">
                <span className="text-[#009ee3] text-2xl font-black">Q.</span>
                {faq.q}
              </h3>
              <div className="flex items-start gap-4 text-gray-400 leading-relaxed">
                <span className="text-[#009ee3]/0 text-2xl font-black select-none">Q.</span>
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-gray-400 mb-4">Still have questions?</p>
          <a href="/about-us/contact" className="text-[#009ee3] font-bold hover:underline text-lg">
            Contact our support team →
          </a>
        </div>
      </div>
    </div>
  );
}
