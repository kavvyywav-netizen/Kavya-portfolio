import React from 'react';
import { ArrowRight, User, Sparkles, Upload } from 'lucide-react';

export default function Home({ profile, onQuickPhotoUpload }) {
  const displayName = profile.fullName?.trim() || 'Your Name';
  const displayHeadline =
    profile.headline?.trim() || 'Aspiring Developer & Creator';
  const displayIntro =
    profile.shortIntro?.trim() ||
    'A short introduction about who you are, what you love building, and what you are working toward will appear here.';

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file && onQuickPhotoUpload) {
      onQuickPhotoUpload(file);
    }
  };

  return (
    <section id="home" className="section hero-section">
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={15} />
            <span>{displayHeadline}</span>
          </div>

          <h1 className="hero-title">
            Hello, I&apos;m <span className="hero-name-highlight">{displayName}</span>
          </h1>

          <p className="hero-intro">{displayIntro}</p>

          <div className="hero-actions">
            <a href="#about" className="btn btn-primary">
              <User size={17} />
              <span>About Me</span>
            </a>
            <a href="#projects" className="btn btn-secondary">
              <span>View Projects</span>
              <ArrowRight size={17} />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="profile-frame-outer">
            <div className="profile-frame-inner">
              {profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={`${displayName} profile`}
                  className="profile-image"
                />
              ) : (
                <div className="empty-photo-slot">
                  <div className="empty-photo-icon">
                    <Upload size={26} />
                  </div>
                  <p className="empty-photo-title">Empty Profile Photo</p>
                  <p className="empty-photo-hint">
                    Upload your photo here or in Admin
                  </p>
                </div>
              )}
            </div>

            {onQuickPhotoUpload && (
              <label className="photo-upload-chip" title="Upload profile photo">
                <Upload size={14} />
                <span>{profile.avatarUrl ? 'Change Photo' : 'Upload Photo'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  hidden
                />
              </label>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
