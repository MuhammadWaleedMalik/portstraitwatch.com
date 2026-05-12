export default function TeamPage() {
  const team = [
    { name: 'Dr. Sarah Mitchell', role: 'Lead Researcher, IMF', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop' },
    { name: 'Prof. David Chen', role: 'Director, ECI Oxford', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop' },
    { name: 'Elena Rodriguez', role: 'Senior Data Scientist', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop' },
    { name: 'James Wilson', role: 'Maritime Analyst', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop' },
    { name: 'Dr. Maria Garcia', role: 'Climate Economist', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop' },
    { name: 'Thomas Mueller', role: 'Software Architect', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop' },
  ];

  return (
    <div className="min-h-screen bg-[#0A1A30] text-white">
      <div className="max-w-[1200px] mx-auto px-6 py-20">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">The Team</h1>
        <p className="text-xl text-gray-400 mb-16 max-w-2xl">
          Meet the experts behind Portstraitwatch, a multidisciplinary group of economists, 
          data scientists, and maritime specialists.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {team.map((member) => (
            <div key={member.name} className="group">
              <div className="relative mb-6 overflow-hidden rounded-2xl aspect-square border border-gray-700 bg-[#0b1d35]">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A1A30] via-transparent to-transparent opacity-60"></div>
              </div>
              <h3 className="text-2xl font-bold text-white group-hover:text-[#009ee3] transition-colors">{member.name}</h3>
              <p className="text-gray-400 font-medium">{member.role}</p>
            </div>
          ))}
        </div>

        <div className="mt-24 p-10 bg-[#0b1d35] rounded-3xl border border-gray-700 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Mission</h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-8">
            We are always looking for passionate researchers and developers to help us 
            build the future of trade monitoring.
          </p>
          <button className="bg-[#009ee3] hover:bg-[#008bc7] px-8 py-3 rounded-full font-bold transition-all">
            View Careers
          </button>
        </div>
      </div>
    </div>
  );
}
