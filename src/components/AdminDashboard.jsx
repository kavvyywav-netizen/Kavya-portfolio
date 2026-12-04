import React, { useState, useEffect } from 'react';
import {
  User,
  FolderGit2,
  Award,
  FileText,
  Sparkles,
  Upload,
  Trash2,
  Edit3,
  Plus,
  CheckCircle2,
  LogOut,
  ShieldCheck,
} from 'lucide-react';

export default function AdminDashboard({
  profile,
  projects,
  certifications,
  skills,
  sessionUser,
  onSignOut,
  onSaveProfile,
  onUploadAvatar,
  onUploadResume,
  onAddProject,
  onEditProject,
  onDeleteProject,
  onAddCertification,
  onDeleteCertification,
  onAddSkill,
  onRemoveSkill,
}) {
  const [activeTab, setActiveTab] = useState('profile');
  const [statusBanner, setStatusBanner] = useState('');

  // Profile & Contact form state
  const [profileForm, setProfileForm] = useState({
    fullName: '',
    headline: '',
    shortIntro: '',
    biography: '',
    education: '',
    interests: '',
    email: '',
    linkedin: '',
    github: '',
  });

  // Project form state
  const [editingProjectId, setEditingProjectId] = useState(null);
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    technologies: '',
    liveUrl: '',
    githubUrl: '',
    imageUrl: '',
    imageFile: null,
  });

  // Certificate form state
  const [certForm, setCertForm] = useState({
    name: '',
    issuer: '',
    issueDate: '',
    fileUrl: '',
    fileType: 'image',
    fileObj: null,
  });

  // Skill form state
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCategory, setNewSkillCategory] = useState('Core');

  useEffect(() => {
    setProfileForm({
      fullName: profile.fullName || '',
      headline: profile.headline || '',
      shortIntro: profile.shortIntro || '',
      biography: profile.biography || '',
      education: profile.education || '',
      interests: profile.interests || '',
      email: profile.email || '',
      linkedin: profile.linkedin || '',
      github: profile.github || '',
    });
  }, [profile]);

  const notify = (msg) => {
    setStatusBanner(msg);
    setTimeout(() => {
      setStatusBanner('');
    }, 3500);
  };

  // Profile save handler
  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    if (onSaveProfile) {
      await onSaveProfile({
        ...profile,
        ...profileForm,
      });
    }
    notify('Profile & contact details saved.');
  };

  // Avatar upload handler
  const handleAvatarFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !onUploadAvatar) return;
    await onUploadAvatar(file);
    notify('Profile photo updated.');
  };

  // Resume upload handler
  const handleResumeFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !onUploadResume) return;
    await onUploadResume(file);
    notify(`Resume "${file.name}" uploaded.`);
  };

  // Project form handlers
  const resetProjectForm = () => {
    setEditingProjectId(null);
    setProjectForm({
      title: '',
      description: '',
      technologies: '',
      liveUrl: '',
      githubUrl: '',
      imageUrl: '',
      imageFile: null,
    });
  };

  const handleProjectImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setProjectForm((prev) => ({
      ...prev,
      imageUrl: URL.createObjectURL(file),
      imageFile: file,
    }));
  };

  const handleProjectSubmit = async (e) => {
    e.preventDefault();
    if (!projectForm.title.trim()) return;

    const techArray = projectForm.technologies
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      id: editingProjectId || Date.now().toString(),
      title: projectForm.title.trim(),
      description: projectForm.description.trim(),
      technologies: techArray,
      liveUrl: projectForm.liveUrl.trim(),
      githubUrl: projectForm.githubUrl.trim(),
      imageUrl: projectForm.imageUrl,
      imageFile: projectForm.imageFile,
    };

    if (editingProjectId && onEditProject) {
      await onEditProject(payload);
      notify('Project updated.');
    } else if (onAddProject) {
      await onAddProject(payload);
      notify('Project added.');
    }

    resetProjectForm();
  };

  const startEditingProject = (proj) => {
    setEditingProjectId(proj.id);
    setProjectForm({
      title: proj.title || '',
      description: proj.description || '',
      technologies: Array.isArray(proj.technologies)
        ? proj.technologies.join(', ')
        : proj.technologies || '',
      liveUrl: proj.liveUrl || '',
      githubUrl: proj.githubUrl || '',
      imageUrl: proj.imageUrl || '',
      imageFile: null,
    });
    setActiveTab('projects');
  };

  // Certificate form handlers
  const handleCertFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const isPdf =
      file.type === 'application/pdf' ||
      file.name.toLowerCase().endsWith('.pdf');

    setCertForm((prev) => ({
      ...prev,
      fileUrl: URL.createObjectURL(file),
      fileType: isPdf ? 'pdf' : 'image',
      fileObj: file,
    }));
  };

  const handleCertSubmit = async (e) => {
    e.preventDefault();
    if (!certForm.name.trim()) return;

    if (onAddCertification) {
      await onAddCertification({
        id: Date.now().toString(),
        name: certForm.name.trim(),
        issuer: certForm.issuer.trim(),
        issueDate: certForm.issueDate.trim(),
        fileUrl: certForm.fileUrl,
        fileType: certForm.fileType,
        fileObj: certForm.fileObj,
      });
    }

    setCertForm({
      name: '',
      issuer: '',
      issueDate: '',
      fileUrl: '',
      fileType: 'image',
      fileObj: null,
    });
    notify('Certificate added.');
  };

  // Skill add handler
  const handleSkillSubmit = async (e) => {
    e.preventDefault();
    if (!newSkillName.trim() || !onAddSkill) return;

    await onAddSkill({
      id: Date.now().toString(),
      name: newSkillName.trim(),
      category: newSkillCategory,
    });

    setNewSkillName('');
    notify('Skill added.');
  };

  return (
    <main className="section admin-section">
      <div className="container">
        {/* Top Admin Header */}
        <div className="admin-header-card">
          <div>
            <div className="admin-badge">
              <ShieldCheck size={15} />
              <span>Portfolio Studio</span>
            </div>
            <h1 className="admin-title">Admin Dashboard</h1>
            <p className="admin-subtitle">
              {sessionUser?.email
                ? `Signed in as ${sessionUser.email}`
                : 'Manage your profile, uploads, projects, certifications, resume, and skills.'}
            </p>
          </div>

          {sessionUser && onSignOut && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onSignOut}
            >
              <LogOut size={16} />
              <span>Sign Out</span>
            </button>
          )}
        </div>

        {statusBanner && (
          <div className="admin-status-banner" role="status">
            <CheckCircle2 size={18} />
            <span>{statusBanner}</span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="admin-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'profile'}
            className={`admin-tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <User size={16} />
            <span>Profile &amp; Resume</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'projects'}
            className={`admin-tab-btn ${activeTab === 'projects' ? 'active' : ''}`}
            onClick={() => setActiveTab('projects')}
          >
            <FolderGit2 size={16} />
            <span>Projects ({projects.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'certifications'}
            className={`admin-tab-btn ${activeTab === 'certifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('certifications')}
          >
            <Award size={16} />
            <span>Certificates ({certifications.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'skills'}
            className={`admin-tab-btn ${activeTab === 'skills' ? 'active' : ''}`}
            onClick={() => setActiveTab('skills')}
          >
            <Sparkles size={16} />
            <span>Skills &amp; Contact</span>
          </button>
        </div>

        {/* TAB 1: PROFILE, PHOTO & RESUME */}
        {activeTab === 'profile' && (
          <div className="admin-panel-stack">
            {/* Media Uploads Card */}
            <div className="admin-card">
              <h3>Profile Photo &amp; Resume PDF</h3>
              <p className="admin-card-desc">
                Upload or replace your profile picture and resume file.
              </p>

              <div className="admin-media-grid">
                <div className="admin-media-box">
                  <div className="admin-avatar-preview">
                    {profile.avatarUrl ? (
                      <img src={profile.avatarUrl} alt="Profile" />
                    ) : (
                      <span>No Photo</span>
                    )}
                  </div>
                  <div>
                    <strong>Profile Photo</strong>
                    <p className="admin-hint">JPG, PNG, or WEBP</p>
                    <label className="btn btn-secondary admin-small-btn">
                      <Upload size={15} />
                      <span>Upload Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleAvatarFile}
                        hidden
                      />
                    </label>
                  </div>
                </div>

                <div className="admin-media-box">
                  <div className="resume-icon-wrap">
                    <FileText size={26} />
                  </div>
                  <div>
                    <strong>Resume Document</strong>
                    <p className="admin-hint">
                      {profile.resumeFileName || 'No PDF uploaded yet'}
                    </p>
                    <label className="btn btn-secondary admin-small-btn">
                      <Upload size={15} />
                      <span>
                        {profile.resumeUrl ? 'Replace PDF' : 'Upload PDF'}
                      </span>
                      <input
                        type="file"
                        accept="application/pdf,.pdf"
                        onChange={handleResumeFile}
                        hidden
                      />
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Personal Details Form */}
            <form className="admin-card" onSubmit={handleProfileSubmit}>
              <h3>Personal Information &amp; About Me</h3>

              <div className="form-grid-2">
                <div className="form-group">
                  <label htmlFor="adm-name">Your Name</label>
                  <input
                    id="adm-name"
                    type="text"
                    placeholder="e.g., Kavya"
                    value={profileForm.fullName}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, fullName: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="adm-headline">Role / Tagline</label>
                  <input
                    id="adm-headline"
                    type="text"
                    placeholder="e.g., Aspiring AI & Web Developer"
                    value={profileForm.headline}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, headline: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="adm-intro">Short Home Introduction</label>
                <textarea
                  id="adm-intro"
                  rows="2"
                  placeholder="A concise intro shown at the top of your portfolio..."
                  value={profileForm.shortIntro}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, shortIntro: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label htmlFor="adm-bio">Biography</label>
                <textarea
                  id="adm-bio"
                  rows="4"
                  placeholder="Tell visitors about your background, goals, and what you love building..."
                  value={profileForm.biography}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, biography: e.target.value })
                  }
                />
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label htmlFor="adm-edu">Education</label>
                  <textarea
                    id="adm-edu"
                    rows="3"
                    placeholder="Degree, college/university, year..."
                    value={profileForm.education}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, education: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="adm-interests">Interests</label>
                  <textarea
                    id="adm-interests"
                    rows="3"
                    placeholder="AI companions, embedded hardware, UI design..."
                    value={profileForm.interests}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, interests: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="editor-panel-footer">
                <button type="submit" className="btn btn-primary">
                  Save Profile Details
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 2: PROJECTS MANAGER */}
        {activeTab === 'projects' && (
          <div className="admin-panel-stack">
            <form className="admin-card" onSubmit={handleProjectSubmit}>
              <h3>{editingProjectId ? 'Edit Project' : 'Add New Project'}</h3>

              <div className="form-grid-2">
                <div className="form-group">
                  <label htmlFor="adm-proj-title">Project Title *</label>
                  <input
                    id="adm-proj-title"
                    type="text"
                    required
                    placeholder="Project title"
                    value={projectForm.title}
                    onChange={(e) =>
                      setProjectForm({ ...projectForm, title: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="adm-proj-tech">Technologies (comma-separated)</label>
                  <input
                    id="adm-proj-tech"
                    type="text"
                    placeholder="React, Vite, Supabase, ESP32"
                    value={projectForm.technologies}
                    onChange={(e) =>
                      setProjectForm({
                        ...projectForm,
                        technologies: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="adm-proj-desc">Description</label>
                <textarea
                  id="adm-proj-desc"
                  rows="3"
                  placeholder="What did you build and how does it work?"
                  value={projectForm.description}
                  onChange={(e) =>
                    setProjectForm({
                      ...projectForm,
                      description: e.target.value,
                    })
                  }
                />
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label htmlFor="adm-proj-live">Live Demo Link</label>
                  <input
                    id="adm-proj-live"
                    type="url"
                    placeholder="https://..."
                    value={projectForm.liveUrl}
                    onChange={(e) =>
                      setProjectForm({ ...projectForm, liveUrl: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="adm-proj-git">GitHub Repository Link</label>
                  <input
                    id="adm-proj-git"
                    type="url"
                    placeholder="https://github.com/..."
                    value={projectForm.githubUrl}
                    onChange={(e) =>
                      setProjectForm({
                        ...projectForm,
                        githubUrl: e.target.value,
                      })
                    }
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Project Thumbnail</label>
                <div className="file-upload-row">
                  <label className="btn btn-secondary">
                    <Upload size={15} />
                    <span>
                      {projectForm.imageUrl ? 'Change Image' : 'Upload Thumbnail'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleProjectImage}
                      hidden
                    />
                  </label>
                  {projectForm.imageUrl && (
                    <img
                      src={projectForm.imageUrl}
                      alt="Preview"
                      className="mini-thumb-preview"
                    />
                  )}
                </div>
              </div>

              <div className="editor-panel-footer">
                {editingProjectId && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={resetProjectForm}
                  >
                    Cancel Edit
                  </button>
                )}
                <button type="submit" className="btn btn-primary">
                  <Plus size={16} />
                  <span>{editingProjectId ? 'Update Project' : 'Add Project'}</span>
                </button>
              </div>
            </form>

            <div className="admin-card">
              <h3>Saved Projects ({projects.length})</h3>
              {projects.length === 0 ? (
                <p className="admin-hint">No projects added yet.</p>
              ) : (
                <div className="admin-list">
                  {projects.map((proj) => (
                    <div key={proj.id} className="admin-list-row">
                      <div>
                        <strong>{proj.title}</strong>
                        <p className="admin-hint">
                          {(proj.technologies || []).join(', ') || 'No tags'}
                        </p>
                      </div>
                      <div className="admin-row-actions">
                        <button
                          type="button"
                          className="manage-action-btn"
                          onClick={() => startEditingProject(proj)}
                        >
                          <Edit3 size={14} />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          className="manage-action-btn danger"
                          onClick={() => {
                            onDeleteProject(proj.id);
                            notify('Project deleted.');
                          }}
                        >
                          <Trash2 size={14} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: CERTIFICATIONS MANAGER */}
        {activeTab === 'certifications' && (
          <div className="admin-panel-stack">
            <form className="admin-card" onSubmit={handleCertSubmit}>
              <h3>Add Certificate</h3>

              <div className="form-grid-2">
                <div className="form-group">
                  <label htmlFor="adm-cert-name">Certificate Name *</label>
                  <input
                    id="adm-cert-name"
                    type="text"
                    required
                    placeholder="Certificate title"
                    value={certForm.name}
                    onChange={(e) =>
                      setCertForm({ ...certForm, name: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="adm-cert-org">Issuing Organization *</label>
                  <input
                    id="adm-cert-org"
                    type="text"
                    required
                    placeholder="Organization name"
                    value={certForm.issuer}
                    onChange={(e) =>
                      setCertForm({ ...certForm, issuer: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label htmlFor="adm-cert-date">Issue Date</label>
                  <input
                    id="adm-cert-date"
                    type="text"
                    placeholder="e.g., Dec 2026"
                    value={certForm.issueDate}
                    onChange={(e) =>
                      setCertForm({ ...certForm, issueDate: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label>Certificate File (Image or PDF)</label>
                  <label className="btn btn-secondary">
                    <Upload size={15} />
                    <span>
                      {certForm.fileUrl ? 'File Selected ✓' : 'Choose File'}
                    </span>
                    <input
                      type="file"
                      accept="image/*,application/pdf"
                      onChange={handleCertFile}
                      hidden
                    />
                  </label>
                </div>
              </div>

              <div className="editor-panel-footer">
                <button type="submit" className="btn btn-primary">
                  <Plus size={16} />
                  <span>Save Certificate</span>
                </button>
              </div>
            </form>

            <div className="admin-card">
              <h3>Saved Certificates ({certifications.length})</h3>
              {certifications.length === 0 ? (
                <p className="admin-hint">No certificates uploaded yet.</p>
              ) : (
                <div className="admin-list">
                  {certifications.map((cert) => (
                    <div key={cert.id} className="admin-list-row">
                      <div>
                        <strong>{cert.name}</strong>
                        <p className="admin-hint">
                          {cert.issuer} {cert.issueDate ? `• ${cert.issueDate}` : ''}
                        </p>
                      </div>
                      <button
                        type="button"
                        className="manage-action-btn danger"
                        onClick={() => {
                          onDeleteCertification(cert.id);
                          notify('Certificate removed.');
                        }}
                      >
                        <Trash2 size={14} />
                        <span>Delete</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 4: SKILLS & CONTACT */}
        {activeTab === 'skills' && (
          <div className="admin-panel-stack">
            <form className="admin-card" onSubmit={handleSkillSubmit}>
              <h3>Manage Skills</h3>
              <div className="skill-add-bar admin-skill-bar">
                <input
                  type="text"
                  placeholder="New skill name..."
                  value={newSkillName}
                  onChange={(e) => setNewSkillName(e.target.value)}
                  className="skill-input"
                />
                <select
                  value={newSkillCategory}
                  onChange={(e) => setNewSkillCategory(e.target.value)}
                  className="skill-select"
                >
                  <option value="Frontend">Frontend</option>
                  <option value="AI & Data">AI &amp; Data</option>
                  <option value="Hardware & IoT">Hardware &amp; IoT</option>
                  <option value="Tools">Tools</option>
                  <option value="Core">Core</option>
                </select>
                <button type="submit" className="btn btn-primary">
                  <Plus size={16} />
                  <span>Add</span>
                </button>
              </div>

              <div className="skills-tags-grid admin-skills-grid">
                {skills.map((sk) => (
                  <div key={sk.id} className="skill-pill-card">
                    <span className="skill-pill-name">{sk.name}</span>
                    {sk.category && (
                      <span className="skill-pill-cat">{sk.category}</span>
                    )}
                    <button
                      type="button"
                      className="skill-remove-btn"
                      onClick={() => onRemoveSkill(sk.id)}
                      aria-label={`Remove ${sk.name}`}
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
              </div>
            </form>

            <form className="admin-card" onSubmit={handleProfileSubmit}>
              <h3>Contact Links</h3>
              <div className="form-group">
                <label htmlFor="adm-email">Email</label>
                <input
                  id="adm-email"
                  type="email"
                  placeholder="your.email@example.com"
                  value={profileForm.email}
                  onChange={(e) =>
                    setProfileForm({ ...profileForm, email: e.target.value })
                  }
                />
              </div>

              <div className="form-grid-2">
                <div className="form-group">
                  <label htmlFor="adm-linkedin">LinkedIn URL</label>
                  <input
                    id="adm-linkedin"
                    type="url"
                    placeholder="https://linkedin.com/in/..."
                    value={profileForm.linkedin}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, linkedin: e.target.value })
                    }
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="adm-github">GitHub URL</label>
                  <input
                    id="adm-github"
                    type="url"
                    placeholder="https://github.com/..."
                    value={profileForm.github}
                    onChange={(e) =>
                      setProfileForm({ ...profileForm, github: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="editor-panel-footer">
                <button type="submit" className="btn btn-primary">
                  Save Contact Links
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </main>
  );
}
