import React from "react";

const SkillsList = () => {
  const categories = [
    {
      title: "Front-end Architecture",
      skills: ["React / Next.js", "TypeScript", "Astro", "Tailwind CSS"],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
      )
    },
    {
      title: "Creative Systems",
      skills: ["Figma / UI Design", "Motion Design", "WebGL / Canvas", "GSAP"],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"></path><path d="M2 12h20"></path></svg>
      )
    },
    {
      title: "Backend & Logic",
      skills: ["Node.js", "PostgreSQL", "Firebase", "API Design"],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M3 5V19A9 3 0 0 0 21 19V5"></path><path d="M3 12A9 3 0 0 0 21 12"></path></svg>
      )
    }
  ];

  return (
    <div className="space-y-12">
      <div className="flex items-center gap-4 border-b border-white/5 pb-8">
        <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-[--accent]">Capabilites</h2>
        <div className="h-[1px] flex-grow bg-white/5"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((cat, idx) => (
          <div key={idx} className="glass-card p-10 rounded-[2.5rem] space-y-8 group">
             <div className="flex items-center justify-between">
                <div className="p-3 bg-[--accent]/10 text-[--accent] rounded-2xl border border-[--accent]/20">
                   {cat.icon}
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/20">0{idx + 1}</span>
             </div>
             
             <div className="space-y-6">
               <h3 className="text-xl font-bold tracking-tight text-white">{cat.title}</h3>
               
               <div className="grid grid-cols-1 gap-y-3">
                 {cat.skills.map((skill, sIdx) => (
                   <div key={sIdx} className="flex items-center gap-3">
                     <div className="w-1 h-1 rounded-full bg-[--accent]"></div>
                     <span className="text-xs font-bold uppercase tracking-widest text-[--fg-muted]">{skill}</span>
                   </div>
                 ))}
               </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SkillsList;


