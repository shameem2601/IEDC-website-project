import { useEffect, useState } from 'react';
import { client, urlFor } from '../../sanity/client';

const Team = () => {
  const [teamData, setTeamData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const data = await client.fetch(`*[_type == "member"]`);
        setTeamData(data);
      } catch (error) {
        console.error("Error fetching team data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTeam();
  }, []);

  const topLevel = teamData.filter(member => member.level === 'top');
  const coreLevel = teamData.filter(member => member.level === 'core');
  const generalLevel = teamData.filter(member => member.level === 'general');

  return (
    <section id="team" className="py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 reveal">The People Behind the Vision</h2>
        <p className="text-secondary mb-16 reveal delay-100">Mentors, leaders, and builders.</p>

        {loading ? (
          <p className="text-center text-secondary py-12">Loading team...</p>
        ) : (
          <>
            {/* Nodal Officer / Coordinator (Top Level) */}
            {topLevel.length > 0 && (
              <div className="flex justify-center mb-16 reveal delay-200">
                {topLevel.map(member => {
                  const memberImage = member.photo || member.image;
                  return (
                  <div key={member._id} className="group relative w-64 text-center">
                    <div className="w-40 h-40 mx-auto rounded-full overflow-hidden mb-4 border-4 border-warm-gray group-hover:border-orange transition-colors duration-300">
                      {memberImage ? (
                        <img 
                          src={urlFor(memberImage).width(400).height(400).url()} 
                          alt={member.name} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-200"></div>
                      )}
                    </div>
                    <h3 className="text-xl font-bold">{member.name}</h3>
                    <p className="text-secondary font-medium">{member.role}</p>
                    
                    {/* Socials hover */}
                    {member.linkedin && (
                      <div className="absolute inset-x-0 bottom-14 opacity-0 group-hover:opacity-100 transition-opacity flex justify-center gap-2">
                        <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="w-8 h-8 rounded-full bg-white shadow-md flex items-center justify-center text-primary hover:text-orange">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.751-.79-1.751-1.764s.785-1.764 1.751-1.764 1.751.79 1.751 1.764-.784 1.764-1.751 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                        </a>
                      </div>
                    )}
                  </div>
                  );
                })}
              </div>
            )}

            {/* Core Leads & General Members */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 reveal delay-300">
              {[...coreLevel, ...generalLevel].map((member) => (
                <div key={member._id} className="group glass-card p-6 rounded-3xl hover:-translate-y-2 hover:shadow-xl hover:shadow-orange/5 transition-all duration-300 text-center relative overflow-hidden flex flex-col items-center">
                  <div className="w-24 h-24 mx-auto rounded-full overflow-hidden mb-4 shrink-0">
                    {member.photo ? (
                      <img 
                        src={urlFor(member.photo).width(400).height(400).url()} 
                        alt={member.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform" 
                      />
                    ) : (
                      <div className="w-full h-full bg-gray-200"></div>
                    )}
                  </div>
                  <h3 className="font-bold">{member.name}</h3>
                  <p className="text-sm text-secondary">{member.role}</p>
                  <div className="h-1 w-0 bg-[image:var(--background-image-gradient-signature)] absolute bottom-0 left-0 group-hover:w-full transition-all duration-300"></div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Team;
