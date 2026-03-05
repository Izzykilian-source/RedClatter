// src/components/Team.jsx
const TEAM_MEMBERS = [
  { name: "Ratih", role: "Founder & Creative Director", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" },
  { name: "Naura", role: "Head of Curation", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80" },
  { name: "Candra", role: "Customer Experience", image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=400&q=80" },
];

export default function Team() {
  return (
    <section id="team" className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl font-bold mb-4">Meet the Women Behind the Brand</h2>
          <p className="text-gray-500 max-w-2xl mx-auto">Keluarga kecil kami yang berdedikasi untuk mendukung kesuksesan Anda.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {TEAM_MEMBERS.map((member, idx) => (
            <div key={idx} className="text-center group">
              <div className="relative w-48 h-48 mx-auto mb-6 overflow-hidden rounded-full">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <h3 className="font-serif text-xl font-bold text-brand-charcoal">{member.name}</h3>
              <p className="text-brand-orange text-sm font-medium mt-1">{member.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}