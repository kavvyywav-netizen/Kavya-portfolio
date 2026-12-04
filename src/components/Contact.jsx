import React, { useState, useEffect } from 'react';
import {
  Mail,
  Linkedin,
  Github,
  ArrowUpRight,
  Edit3,
  Check,
  X,
} from 'lucide-react';

export default function Contact({ profile, canManage, onUpdateContact }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({
    email: profile.email || '',
    linkedin: profile.linkedin || '',
    github: profile.github || '',
  });

  useEffect(() => {
    setDraft({
      email: profile.email || '',
      linkedin: profile.linkedin || '',
      github: profile.github || '',
    });
  }, [profile.email, profile.linkedin, profile.github]);

  const handleSave = (e) => {
    e.preventDefault();
    if (onUpdateContact) {
      onUpdateContact({
        ...profile,
        email: draft.email.trim(),
        linkedin: draft.linkedin.trim(),
        github: draft.github.trim(),
      });
    }
    setEditing(false);
  };

  const formattedLinkedin = profile.linkedin
    ? profile.linkedin.startsWith('http')
      ? profile.linkedin
      : `https://${profile.linkedin}`
    : '';

  const formattedGithub = profile.github
    ? profile.github.startsWith('http')
      ? profile.github
      : `https://${profile.github}`
    : '';

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Let&apos;s Connect</span>
          <h2 className="section-title">Contact</h2>
          <p className="section-subtitle">
            Reach out for opportunities, collaborations, or questions about my
            work.
          </p>

          {canManage && !editing && (
            <div className="section-action-bar">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setEditing(true)}
              >
                <Edit3 size={16} />
                <span>Edit Contact Links</span>
              </button>
            </div>
          )}
        </div>

        {canManage && editing ? (
          <form className="editor-panel contact-edit-panel" onSubmit={handleSave}>
            <div className="editor-panel-header">
              <h3>Update Contact Information</h3>
              <button
                type="button"
                className="icon-close-btn"
                onClick={() => setEditing(false)}
                aria-label="Close contact editor"
              >
                <X size={20} />
              </button>
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Email Address</label>
              <input
                id="contact-email"
                type="email"
                placeholder="your.email@example.com"
                value={draft.email}
                onChange={(e) =>
                  setDraft({ ...draft, email: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-linkedin">LinkedIn Profile URL</label>
              <input
                id="contact-linkedin"
                type="url"
                placeholder="https://linkedin.com/in/your-profile"
                value={draft.linkedin}
                onChange={(e) =>
                  setDraft({ ...draft, linkedin: e.target.value })
                }
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-github">GitHub Profile URL</label>
              <input
                id="contact-github"
                type="url"
                placeholder="https://github.com/your-username"
                value={draft.github}
                onChange={(e) =>
                  setDraft({ ...draft, github: e.target.value })
                }
              />
            </div>

            <div className="editor-panel-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setEditing(false)}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                <Check size={16} />
                <span>Save Contact</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="contact-grid">
            {/* Email Card */}
            {profile.email ? (
              <a
                href={`mailto:${profile.email}`}
                className="contact-card clickable"
              >
                <div className="contact-icon-box">
                  <Mail size={22} />
                </div>
                <div className="contact-card-info">
                  <span className="contact-label">Email</span>
                  <span className="contact-value">{profile.email}</span>
                </div>
                <ArrowUpRight size={18} className="contact-arrow" />
              </a>
            ) : (
              <div className="contact-card empty">
                <div className="contact-icon-box">
                  <Mail size={22} />
                </div>
                <div className="contact-card-info">
                  <span className="contact-label">Email</span>
                  <span className="contact-placeholder">Add your email address</span>
                </div>
              </div>
            )}

            {/* LinkedIn Card */}
            {formattedLinkedin ? (
              <a
                href={formattedLinkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card clickable"
              >
                <div className="contact-icon-box">
                  <Linkedin size={22} />
                </div>
                <div className="contact-card-info">
                  <span className="contact-label">LinkedIn</span>
                  <span className="contact-value">View LinkedIn Profile</span>
                </div>
                <ArrowUpRight size={18} className="contact-arrow" />
              </a>
            ) : (
              <div className="contact-card empty">
                <div className="contact-icon-box">
                  <Linkedin size={22} />
                </div>
                <div className="contact-card-info">
                  <span className="contact-label">LinkedIn</span>
                  <span className="contact-placeholder">Add your LinkedIn URL</span>
                </div>
              </div>
            )}

            {/* GitHub Card */}
            {formattedGithub ? (
              <a
                href={formattedGithub}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-card clickable"
              >
                <div className="contact-icon-box">
                  <Github size={22} />
                </div>
                <div className="contact-card-info">
                  <span className="contact-label">GitHub</span>
                  <span className="contact-value">Explore GitHub Repositories</span>
                </div>
                <ArrowUpRight size={18} className="contact-arrow" />
              </a>
            ) : (
              <div className="contact-card empty">
                <div className="contact-icon-box">
                  <Github size={22} />
                </div>
                <div className="contact-card-info">
                  <span className="contact-label">GitHub</span>
                  <span className="contact-placeholder">Add your GitHub URL</span>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
