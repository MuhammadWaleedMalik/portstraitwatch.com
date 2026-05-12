'use client';

export default function AlertsPage() {
  const alertTypes = [
    { title: "Port Disruptions", desc: "Real-time alerts for significant delays at major global ports.", icon: "⚓" },
    { title: "Trade Flow Shocks", desc: "Notifications when trade volumes deviate significantly from trends.", icon: "📉" },
    { title: "Chokepoint Status", desc: "Updates on the status of critical chokepoints like Suez and Panama.", icon: "🚢" },
    { title: "Methodology Updates", desc: "Be the first to know when we update our nowcasting models.", icon: "🧠" },
  ];

  return (
    <div className="min-h-screen bg-[#0A1A30] text-white">
      <div className="max-w-[1200px] mx-auto px-6 py-20">
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Stay Ahead of Trade Disruptions</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Subscribe to our real-time alert system and receive critical updates directly to your inbox.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {alertTypes.map((type, index) => (
            <div key={index} className="bg-[#0b1d35] p-8 rounded-2xl border border-gray-700 text-center hover:bg-[#1a365d] transition-colors group">
              <div className="text-5xl mb-6 transform group-hover:scale-110 transition-transform">{type.icon}</div>
              <h3 className="text-xl font-bold mb-3">{type.title}</h3>
              <p className="text-sm text-gray-400">{type.desc}</p>
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto bg-gradient-to-br from-[#0b1d35] to-[#1a365d] p-10 md:p-16 rounded-3xl border border-gray-700 shadow-2xl">
          <h2 className="text-3xl font-bold mb-8 text-center">Customize Your Alerts</h2>
          <form className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                <input 
                  type="text" 
                  className="w-full bg-[#1a365d] border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#009ee3] transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Email Address</label>
                <input 
                  type="email" 
                  className="w-full bg-[#1a365d] border border-gray-600 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-[#009ee3] transition-all"
                  placeholder="john@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-4">Select Regions of Interest</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {["Global", "Americas", "Europe", "Asia", "Middle East", "Africa"].map(region => (
                  <label key={region} className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" className="w-5 h-5 rounded bg-[#1a365d] border-gray-600 text-[#009ee3] focus:ring-[#009ee3]" />
                    <span className="text-sm text-gray-300 group-hover:text-white transition-colors">{region}</span>
                  </label>
                ))}
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full bg-[#009ee3] hover:bg-[#008bc7] text-white font-bold py-4 rounded-xl mt-4 transition-all transform hover:scale-[1.01] active:scale-[0.99]"
            >
              Sign Up for Alerts
            </button>
            <p className="text-center text-xs text-gray-500 mt-4">
              You can unsubscribe at any time. View our <a href="#" className="underline">Privacy Policy</a>.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
