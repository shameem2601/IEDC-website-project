import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight, Calendar, Images } from 'lucide-react';
import { urlFor } from '../../sanity/client';
import './EventGalleryModal.css';

const EventGalleryModal = ({ event, onClose }) => {
  const [isActive, setIsActive] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [lightboxActive, setLightboxActive] = useState(false);

  // Build array of all images (cover + gallery)
  const coverImage = event.banner || event.image;
  const galleryImages = event.gallery || [];
  const allImages = coverImage ? [coverImage, ...galleryImages] : galleryImages;

  // Animate in on mount
  useEffect(() => {
    // Lock body scroll
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Trigger enter animation
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setIsActive(true);
      });
    });

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, []);

  // Close with animation
  const handleClose = useCallback(() => {
    setIsActive(false);
    setTimeout(() => {
      onClose();
    }, 350);
  }, [onClose]);

  // ESC key to close
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (lightboxIndex !== null) {
          closeLightbox();
        } else {
          handleClose();
        }
      }
      if (lightboxIndex !== null) {
        if (e.key === 'ArrowLeft') navigateLightbox(-1);
        if (e.key === 'ArrowRight') navigateLightbox(1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleClose, lightboxIndex]);

  // Lightbox
  const openLightbox = (index) => {
    setLightboxIndex(index);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setLightboxActive(true);
      });
    });
  };

  const closeLightbox = () => {
    setLightboxActive(false);
    setTimeout(() => setLightboxIndex(null), 300);
  };

  const navigateLightbox = (direction) => {
    if (allImages.length === 0) return;
    setLightboxIndex((prev) => {
      const next = prev + direction;
      if (next < 0) return allImages.length - 1;
      if (next >= allImages.length) return 0;
      return next;
    });
  };

  const getImageUrl = (img, width = 800, height = 600) => {
    try {
      return urlFor(img).width(width).height(height).url();
    } catch {
      return '';
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`gallery-modal-backdrop ${isActive ? 'active' : ''}`}
        onClick={handleClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="gallery-modal" role="dialog" aria-modal="true" aria-label={`Gallery for ${event.title}`}>
        <div className={`gallery-modal-content ${isActive ? 'active' : ''}`}>
          {/* Close Button */}
          <button className="gallery-modal-close" onClick={handleClose} aria-label="Close gallery">
            <X size={18} strokeWidth={2.5} />
          </button>

          {/* Hero Cover Image */}
          {coverImage && (
            <div className="gallery-modal-hero" onClick={() => openLightbox(0)}>
              <img
                src={getImageUrl(coverImage, 960, 400)}
                alt={event.title}
                loading="eager"
              />
              <div className="gallery-modal-hero-overlay" />
            </div>
          )}

          {/* Event Info */}
          <div className="gallery-modal-info">
            <div className="gallery-modal-date">
              <Calendar size={13} strokeWidth={2.5} />
              {event.date || 'TBA'}
            </div>
            <h3 className="gallery-modal-title">{event.title}</h3>
            <p className="gallery-modal-desc">{event.description}</p>
          </div>

          {/* Gallery Grid */}
          {galleryImages.length > 0 ? (
            <>
              <div className="gallery-modal-gallery-label">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <Images size={14} strokeWidth={2.5} />
                  Event Gallery — {galleryImages.length} photos
                </span>
              </div>
              <div className="gallery-modal-grid">
                {galleryImages.map((img, index) => (
                  <div
                    key={index}
                    className="gallery-modal-grid-item"
                    onClick={() => openLightbox(index + 1)}
                  >
                    <img
                      src={getImageUrl(img, 400, 300)}
                      alt={`${event.title} photo ${index + 1}`}
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="gallery-modal-empty">
              <Images size={32} strokeWidth={1.5} style={{ margin: '0 auto 12px', opacity: 0.4 }} />
              <p>No additional photos available for this event yet.</p>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && allImages[lightboxIndex] && (
        <div
          className={`lightbox-backdrop ${lightboxActive ? 'active' : ''}`}
          onClick={closeLightbox}
        >
          <img
            className="lightbox-img"
            src={getImageUrl(allImages[lightboxIndex], 1400, 1000)}
            alt={`${event.title} full view`}
            onClick={(e) => e.stopPropagation()}
          />

          <button className="lightbox-close" onClick={closeLightbox} aria-label="Close lightbox">
            <X size={20} strokeWidth={2.5} />
          </button>

          {allImages.length > 1 && (
            <>
              <button
                className="lightbox-nav prev"
                onClick={(e) => { e.stopPropagation(); navigateLightbox(-1); }}
                aria-label="Previous image"
              >
                <ChevronLeft size={22} strokeWidth={2.5} />
              </button>
              <button
                className="lightbox-nav next"
                onClick={(e) => { e.stopPropagation(); navigateLightbox(1); }}
                aria-label="Next image"
              >
                <ChevronRight size={22} strokeWidth={2.5} />
              </button>
              <div className="lightbox-counter">
                {lightboxIndex + 1} / {allImages.length}
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
};

export default EventGalleryModal;
