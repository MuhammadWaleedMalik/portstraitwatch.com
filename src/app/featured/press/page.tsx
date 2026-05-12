export default function PressPage() {
  const articles = [
    {
      source: "The Financial Times",
      title: "New IMF Tool Tracks Global Trade from Space",
      date: "Oct 25, 2024",
      excerpt: "Portstraitwatch provides real-time visibility into shipping bottlenecks that previously took months to identify...",
      url: "#"
    },
    {
      source: "The Economist",
      title: "Why Maritime Chokepoints Matter More Than Ever",
      date: "Nov 02, 2024",
      excerpt: "As geopolitical tensions rise, platforms like Portstraitwatch are becoming essential for global supply chain resilience...",
      url: "#"
    },
    {
      source: "Reuters",
      title: "Satellite Data Shows Suez Canal Congestion Easing",
      date: "Nov 20, 2024",
      excerpt: "Data from the Portstraitwatch platform suggests that vessel throughput has returned to normal levels following the recent disruption...",
      url: "#"
    },
    {
      source: "BBC News",
      title: "How Space Technology is Transforming Economic Forecasting",
      date: "Dec 10, 2024",
      excerpt: "Economists are increasingly looking to the skies to understand what is happening on the ground and at sea...",
      url: "#"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0A1A30] text-white">
      <div className="max-w-[1000px] mx-auto px-6 py-20">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Press Articles</h1>
        <p className="text-xl text-gray-400 mb-16">
          Portstraitwatch in the news. Media coverage from around the globe.
        </p>

        <div className="space-y-8">
          {articles.map((article, index) => (
            <div key={index} className="bg-[#0b1d35] p-8 rounded-2xl border border-gray-700 hover:bg-[#1a365d] transition-all group">
              <div className="flex justify-between items-start mb-4">
                <span className="text-[#009ee3] font-bold tracking-wider uppercase text-sm">{article.source}</span>
                <span className="text-gray-500 text-sm">{article.date}</span>
              </div>
              <h2 className="text-2xl font-bold mb-4 group-hover:text-white transition-colors">{article.title}</h2>
              <p className="text-gray-400 mb-6 leading-relaxed">{article.excerpt}</p>
              <a href={article.url} className="inline-flex items-center gap-2 text-white font-bold hover:text-[#009ee3] transition-colors">
                Read Article
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          ))}
        </div>

        <div className="mt-20 p-12 bg-gradient-to-br from-[#0b1d35] to-[#1a365d] rounded-3xl border border-gray-700 text-center">
          <h2 className="text-3xl font-bold mb-4">Media Inquiries</h2>
          <p className="text-gray-300 mb-8 max-w-xl mx-auto">
            Are you a journalist looking for data or an expert opinion on global maritime trade?
          </p>
          <a href="/about-us/contact" className="bg-white text-[#0b1d35] px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors">
            Contact Press Office
          </a>
        </div>
      </div>
    </div>
  );
}
