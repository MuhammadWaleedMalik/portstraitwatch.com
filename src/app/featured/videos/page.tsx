export default function VideosPage() {
  const content = [
    {
      title: "Launching Portstraitwatch: A New Era for Trade Monitoring",
      type: "Video",
      date: "Oct 24, 2024",
      description: "Watch the official launch event featuring experts from the IMF and Oxford University.",
      image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&h=450&fit=crop"
    },
    {
      title: "Understanding Maritime Chokepoints",
      type: "Presentation",
      date: "Nov 12, 2024",
      description: "A deep dive into the vulnerability of global trade to chokepoint disruptions.",
      image: "https://images.unsplash.com/photo-1454165833767-027ffea70250?w=800&h=450&fit=crop"
    },
    {
      title: "Climate Change and Global Shipping Routes",
      type: "Blog",
      date: "Dec 05, 2024",
      description: "Exploring how rising sea levels and extreme weather are reshaping maritime logistics.",
      image: "https://images.unsplash.com/photo-1473308491222-5d55dfd1f6d0?w=800&h=450&fit=crop"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0A1A30] text-white">
      <div className="max-w-[1200px] mx-auto px-6 py-20">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Videos, Presentations & Blogs</h1>
        <p className="text-xl text-gray-400 mb-16 max-w-3xl">
          Explore our library of multimedia content, technical deep-dives, and analytical insights.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {content.map((item, index) => (
            <div key={index} className="bg-[#0b1d35] rounded-2xl overflow-hidden border border-gray-700 hover:border-[#009ee3] transition-all group">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-[#009ee3] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  {item.type}
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-500 text-sm mb-2">{item.date}</p>
                <h3 className="text-xl font-bold mb-3 group-hover:text-[#009ee3] transition-colors line-clamp-2">{item.title}</h3>
                <p className="text-gray-400 text-sm mb-6 line-clamp-3">{item.description}</p>
                <button className="text-[#009ee3] font-bold hover:underline flex items-center gap-2">
                  View Content 
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
