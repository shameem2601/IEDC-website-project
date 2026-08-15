import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Mail, Shield } from 'lucide-react';
import { client, urlFor } from '../../sanity/client';
import './MemberProfile.css';

// Inline SVG icons for brands not available in lucide-react
const InstagramIcon = ({ size = 20, strokeWidth = 2 }) => (
  <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
  </svg>
);

const LinkedinIcon = ({ size = 20 }) => (
  <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.751-.79-1.751-1.764s.785-1.764 1.751-1.764 1.751.79 1.751 1.764-.784 1.764-1.751 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
  </svg>
);

const MemberProfile = () => {
  const { id } = useParams();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchMember = async () => {
      try {
        // Fetch by Sanity document ID
        const data = await client.fetch(
          `*[_type == "member" && _id == $id][0] {
            _id,
            name,
            role,
            level,
            photo,
            image,
            email,
            instagram,
            linkedin
          }`,
          { id }
        );

        if (data) {
          setMember(data);
        } else {
          setNotFound(true);
        }
      } catch (error) {
        console.error('Error fetching member:', error);
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    fetchMember();
    // Scroll to top on mount
    window.scrollTo(0, 0);
  }, [id]);

  const memberImage = member?.photo || member?.image;

  const getInitials = (name) => {
    if (!name) return '?';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getLevelLabel = (level) => {
    switch (level) {
      case 'top': return 'Leadership';
      case 'core': return 'Core Team';
      case 'general': return 'Member';
      default: return 'Member';
    }
  };

  if (loading) {
    return (
      <div className="profile-page">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="profile-loading">
            <div className="profile-loading-spinner" />
            <p className="text-secondary text-sm font-medium">Loading profile...</p>
          </div>
        </div>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="profile-page">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <Link to="/#team" className="profile-back-btn">
            <ArrowLeft size={16} strokeWidth={2.5} />
            Back to Team
          </Link>
          <div className="profile-not-found">
            <h2>Member Not Found</h2>
            <p>We couldn't find this team member. They may have been removed or the link is incorrect.</p>
            <Link to="/#team" className="profile-back-btn" style={{ marginBottom: 0 }}>
              <ArrowLeft size={16} strokeWidth={2.5} />
              Return to Team
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      {/* Ambient blobs */}
      <div className="profile-blob bg-orange w-80 h-80 rounded-full" style={{ top: '10%', right: '-5%' }} />
      <div className="profile-blob bg-yellow w-96 h-96 rounded-full" style={{ bottom: '10%', left: '-8%' }} />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Back Button */}
        <Link to="/#team" className="profile-back-btn">
          <ArrowLeft size={16} strokeWidth={2.5} />
          Back to Team
        </Link>

        {/* Profile Card */}
        <div className="profile-card">
          {/* Hero Area */}
          <div className="profile-hero">
            <div className="profile-photo-ring">
              <div className="profile-photo">
                {memberImage ? (
                  <img
                    src={urlFor(memberImage).width(500).height(500).url()}
                    alt={member.name}
                  />
                ) : (
                  <div className="profile-photo-placeholder">
                    {getInitials(member.name)}
                  </div>
                )}
              </div>
              <span className={`profile-level-badge ${member.level || 'general'}`}>
                {getLevelLabel(member.level)}
              </span>
            </div>

            <h1 className="profile-name">{member.name}</h1>
            <p className="profile-role">{member.role}</p>
          </div>

          {/* Detail Items */}
          <div className="profile-details">
            {/* Role */}
            <div className="profile-detail-item">
              <div className="profile-detail-icon role-icon">
                <Shield size={20} strokeWidth={2} />
              </div>
              <div className="profile-detail-text">
                <div className="profile-detail-label">Role in Club</div>
                <div className="profile-detail-value">{member.role}</div>
              </div>
            </div>

            {/* Email */}
            {member.email && (
              <div className="profile-detail-item">
                <div className="profile-detail-icon email">
                  <Mail size={20} strokeWidth={2} />
                </div>
                <div className="profile-detail-text">
                  <div className="profile-detail-label">Email Address</div>
                  <div className="profile-detail-value">
                    <a href={`mailto:${member.email}`}>{member.email}</a>
                  </div>
                </div>
              </div>
            )}

            {/* Instagram */}
            {member.instagram && (
              <div className="profile-detail-item">
                <div className="profile-detail-icon instagram">
                  <InstagramIcon size={20} strokeWidth={2} />
                </div>
                <div className="profile-detail-text">
                  <div className="profile-detail-label">Instagram</div>
                  <div className="profile-detail-value">
                    <a href={member.instagram.startsWith('http') ? member.instagram : `https://instagram.com/${member.instagram.replace('@', '')}`} target="_blank" rel="noopener noreferrer">
                      {member.instagram.startsWith('http') ? member.instagram.split('/').pop() : member.instagram}
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* LinkedIn */}
            {member.linkedin && (
              <div className="profile-detail-item">
                <div className="profile-detail-icon linkedin">
                  <LinkedinIcon size={20} strokeWidth={2} />
                </div>
                <div className="profile-detail-text">
                  <div className="profile-detail-label">LinkedIn</div>
                  <div className="profile-detail-value">
                    <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                      View Profile
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Social Action Buttons */}
          {(member.instagram || member.linkedin || member.email) && (
            <div className="profile-social-row">
              {member.instagram && (
                <a
                  href={member.instagram.startsWith('http') ? member.instagram : `https://instagram.com/${member.instagram.replace('@', '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-social-btn instagram"
                >
                  <InstagramIcon size={16} strokeWidth={2.5} />
                  Follow on Instagram
                </a>
              )}
              {member.linkedin && (
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="profile-social-btn linkedin"
                >
                  <LinkedinIcon size={16} strokeWidth={2.5} />
                  Connect on LinkedIn
                </a>
              )}
              {member.email && (
                <a
                  href={`mailto:${member.email}`}
                  className="profile-social-btn email-btn"
                >
                  <Mail size={16} strokeWidth={2.5} />
                  Send Email
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MemberProfile;
