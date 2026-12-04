import React, { useState, useEffect } from 'react';
import {
  BookOpen,
  GraduationCap,
  Heart,
  Upload,
  Edit3,
  Check,
  X,
} from 'lucide-react';

export default function About({ profile, onUpdateProfile, onQuickPhotoUpload }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState({
    biography: profile.biography || '',
    education: profile.education || '',
    interests: profile.interests || '',
  });

  useEffect(() => {
    setDraft({
      biography: profile.biography || '',
      education: profile.education || '',
      interests: profile.interests || '',
    });
  }, [profile.biography, profile.education, profile.interests]);

  const handleSave = (e) => {
    e.preventDefault();
    if (onUpdateProfile) {
      onUpdateProfile({
        ...profile,
        biography: draft.biography,
        education: draft.education,
        interests: draft.interests,
      });
    }
    setIsEditing(false);
  };

  const handleCancel = () => {
    setDraft({
      biography: profile.biography || '',
      education: profile.education || '',
      interests: profile.interests || '',
    });
    setIsEditing(false);
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (file && onQuickPhotoUpload) {
      onQuickPhotoUpload(file);
    }
  };

  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Get to Know Me</span>
          <h2 className="section-title">About Me</h2>
          <p className="section-subtitle">
            Your story, academic journey, and creative interests—ready for you to
            personalize anytime.
          </p>
        </div>

        <div className="about-layout">
          {/* Left Column: Photo Card */}
          <aside className="about-photo-card">
            <div className="about-avatar-box">
              {profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={profile.fullName || 'Profile preview'}
                  className="about-avatar-img"
                />
              ) : (
                <div className="about-avatar-placeholder">
                  <span>No Photo Yet</span>
                </div>
              )}
            </div>

            <p className="about-photo-caption">
              {profile.fullName?.trim() || 'Your Name'}
            </p>

            {onQuickPhotoUpload && (
              <label className="btn btn-secondary about-upload-btn">
                <Upload size={16} />
                <span>{profile.avatarUrl ? 'Replace Photo' : 'Upload Photo'}</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  hidden
                />
              </label>
            )}
          </aside>

          {/* Right Column: Bio, Education & Interests */}
          <div className="about-details-col">
            <div className="about-toolbar">
              <span className="about-status-text">
                {isEditing ? 'Editing About Me details' : 'Portfolio Profile Details'}
              </span>

              {!isEditing ? (
                <button
                  type="button"
                  className="btn btn-secondary about-edit-btn"
                  onClick={() => setIsEditing(true)}
                >
                  <Edit3 size={15} />
                  <span>Edit Bio</span>
                </button>
              ) : (
                <div className="about-edit-actions">
                  <button
                    type="button"
                    className="btn btn-primary about-save-btn"
                    onClick={handleSave}
                  >
                    <Check size={15} />
                    <span>Save</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary about-cancel-btn"
                    onClick={handleCancel}
                  >
                    <X size={15} />
                    <span>Cancel</span>
                  </button>
                </div>
              )}
            </div>

            {isEditing ? (
              <form className="about-form" onSubmit={handleSave}>
                <div className="form-group">
                  <label htmlFor="about-bio-input">Biography</label>
                  <textarea
                    id="about-bio-input"
                    rows="4"
                    placeholder="Write your biography here..."
                    value={draft.biography}
                    onChange={(e) =>
                      setDraft({ ...draft, biography: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="about-edu-input">Education</label>
                  <textarea
                    id="about-edu-input"
                    rows="3"
                    placeholder="Add your degree, college/university, graduation year, or coursework..."
                    value={draft.education}
                    onChange={(e) =>
                      setDraft({ ...draft, education: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="about-interests-input">Interests &amp; Focus</label>
                  <textarea
                    id="about-interests-input"
                    rows="3"
                    placeholder="Add topics, technologies, or hobbies you enjoy..."
                    value={draft.interests}
                    onChange={(e) =>
                      setDraft({ ...draft, interests: e.target.value })
                    }
                  />
                </div>
              </form>
            ) : (
              <div className="about-cards-stack">
                <div className="info-card">
                  <div className="info-card-header">
                    <div className="info-icon-badge">
                      <BookOpen size={18} />
                    </div>
                    <h3>Biography</h3>
                  </div>
                  <p className="info-card-body">
                    {profile.biography?.trim() ||
                      'Your detailed biography placeholder. Click "Edit Bio" or open the Admin Dashboard to write about your journey and goals.'}
                  </p>
                </div>

                <div className="info-card">
                  <div className="info-card-header">
                    <div className="info-icon-badge">
                      <GraduationCap size={18} />
                    </div>
                    <h3>Education</h3>
                  </div>
                  <p className="info-card-body">
                    {profile.education?.trim() ||
                      'Your education placeholder—add your degree, institution, and academic highlights here.'}
                  </p>
                </div>

                <div className="info-card">
                  <div className="info-card-header">
                    <div className="info-icon-badge">
                      <Heart size={18} />
                    </div>
                    <h3>Interests</h3>
                  </div>
                  <p className="info-card-body">
                    {profile.interests?.trim() ||
                      'Your interests placeholder—highlight what excites you outside of class or work.'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
