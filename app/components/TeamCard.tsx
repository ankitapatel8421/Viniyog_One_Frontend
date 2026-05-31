import React from 'react';
interface TeamSectionProps {
  theme: 'light' | 'dark';
}
const TeamSection = ({ theme } : TeamSectionProps) => {
  const teamMembers = [
    { name: "Soum Chakraborty", role: "Founder and CEO", image: "/Soum_sir.jpeg" },
    { name: "Saikiran", role: "CTO & Head of Technical", image: "/Saikiran.jpg" },
    { name: "Pooja Kudale", role: "CMO & Head of Design", image: "/Pooja.jpg" },
    { name: "Neeraj Rakhecha", role: "UI/UX Designer", image: "/Neeraj.jpg" },
    { name: "Madhav", role: "Founding Engineer", image: "/tempmadhav.png" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 p-10 bg-black">
      {teamMembers.map((member, index) => (
        <div 
          key={index} 
          className={`group relative backdrop-blur-md border-2 rounded-[2.5rem] overflow-hidden transition-all duration-300 
            ${theme === 'dark' 
              ? 'bg-[#111111]/60 border-purple-500/20 hover:border-purple-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]' 
              : 'bg-white border-gray-100 shadow-lg hover:border-purple-400'
            } 
            ${index === 3 ? 'md:col-start-1' : ''}`}
        >
          {/* Image Container */}
          <div className="p-4">
            <div className="aspect-square overflow-hidden rounded-[2rem]">
              <img 
                src={member.image} 
                alt={member.name} 
                className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" 
              />
            </div>
          </div>

          {/* Content */}
          <div className="px-8 pb-8 text-left">
            <h3 className={`text-2xl font-bold mb-1 text-white`}>
              {member.name}
            </h3>
            <p className="text-purple-400 font-medium mb-6 text-sm">
              {member.role}
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              {[
                { icon: "in", label: "LinkedIn" },
                { icon: "𝕏", label: "Twitter" },
                { icon: "✉", label: "Email" }
              ].map((social, i) => (
                <button 
                  key={i}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all
                    ${theme === 'dark' 
                      ? 'bg-gray-800/50 border-gray-700/50 text-gray-400 hover:bg-purple-500 hover:text-white hover:border-purple-500' 
                      : 'bg-gray-100 border-gray-200 text-gray-600 hover:bg-purple-100 hover:text-purple-600'
                    }`}
                >
                  <span className="text-xs font-bold">{social.icon}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TeamSection;