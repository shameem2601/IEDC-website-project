import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { client, urlFor } from '../../sanity/client';

const Team = () => {
  const [teamData, setTeamData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeam = async () => {
      try {
        const data = await client.fetch(`*[_type == "member"] {
          _id,
          name,
          role,
          level,
          photo,
          image,
          email,
          instagram,
          linkedin
        }`);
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
                  <Link
                    key={member._id}
                    to={`/member/${member._id}`}
                    className="group relative w-64 text-center block no-underline"
                    style={{ color: 'inherit', textDecoration: 'none' }}
                  >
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
                    
                    {/* View Profile hint on hover */}
                    <div className="mt-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange bg-orange/5 border border-orange/20 px-3 py-1.5 rounded-full">
                        <ExternalLink size={11} strokeWidth={2.5} />
                        View Profile
                      </span>
                    </div>
                  </Link>
                  );
                })}
              </div>
            )}

            {/* Core Leads & General Members */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 reveal delay-300">
              {[...coreLevel, ...generalLevel].map((member) => (
                <Link
                  key={member._id}
                  to={`/member/${member._id}`}
                  className="group glass-card p-6 rounded-3xl hover:-translate-y-2 hover:shadow-xl hover:shadow-orange/5 transition-all duration-300 text-center relative overflow-hidden flex flex-col items-center no-underline block"
                  style={{ color: 'inherit', textDecoration: 'none' }}
                >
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
                  
                  {/* View Profile hint */}
                  <div className="mt-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="text-[10px] font-semibold text-orange">View Profile →</span>
                  </div>

                  <div className="h-1 w-0 bg-[image:var(--background-image-gradient-signature)] absolute bottom-0 left-0 group-hover:w-full transition-all duration-300"></div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default Team;
