
import React from 'react';

const leaders = [
  {
    name: "Nagendra Singh",
    role: "CEO",
    desc: "Former executive at Adecco and AB InBev with proven expertise in startup strategy and finance automation.",
    initials: "NS",
    color: "bg-yellow-400"
  },
  {
    name: "Anoop Rungta",
    role: "CTO",
    desc: "Technology veteran from Oracle, Jio, and RedBus. Architects our core AI infrastructure.",
    initials: "AR",
    color: "bg-zinc-800 text-white"
  },
  {
    name: "Vijay Jha",
    role: "CBO",
    desc: "Expert in real estate transitions, debt and equity fundraising with strong banking relationships.",
    initials: "VJ",
    color: "bg-zinc-800 text-white"
  },
  {
    name: "Sanketh Krishanappa",
    role: "CSO",
    desc: "Seasoned engineering leader with 18+ years of experience. Expert in generative AI innovation.",
    initials: "SK",
    color: "bg-zinc-800 text-white"
  }
];

const Leadership: React.FC = () => {
  return (
    <section className="py-24 max-w-7xl mx-auto px-4">
      <h2 className="text-3xl md:text-5xl font-black mb-16 text-center uppercase tracking-tight">Our <span className="text-yellow-400">Leadership</span> Team</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {leaders.map((leader) => (
          <div key={leader.name} className="glass-card p-8 rounded-3xl border border-zinc-800 hover:border-yellow-400/30 transition-all group">
            <div className={`w-16 h-16 rounded-2xl ${leader.color} flex items-center justify-center text-xl font-black mb-6 group-hover:scale-110 transition-transform`}>
              {leader.initials}
            </div>
            <h3 className="text-xl font-black text-white mb-1 uppercase tracking-tight">{leader.name}</h3>
            <p className="text-yellow-400 text-xs font-black mb-4 uppercase tracking-widest">{leader.role}</p>
            <p className="text-zinc-500 text-sm font-medium leading-relaxed">{leader.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Leadership;
