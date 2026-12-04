import React, { useState } from 'react';
import {
  Plus,
  ExternalLink,
  Github,
  Edit3,
  Trash2,
  FolderGit2,
  Upload,
  X,
} from 'lucide-react';

export default function Projects({
  projects,
  canManage,
  onAddProject,
  onEditProject,
  onDeleteProject,
}) {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    technologies: '',
    liveUrl: '',
    githubUrl: '',
    imageUrl: '',
    imageFile: null,
  });

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      technologies: '',
      liveUrl: '',
      githubUrl: '',
      imageUrl: '',
      imageFile: null,
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleOpenAdd = () => {
    resetForm();
    setShowForm(true);
  };

  const handleOpenEdit = (project) => {
    setEditingId(project.id);
    setFormData({
      title: project.title || '',
      description: project.description || '',
      technologies: Array.isArray(project.technologies)
        ? project.technologies.join(', ')
        : project.technologies || '',
      liveUrl: project.liveUrl || '',
      githubUrl: project.githubUrl || '',
      imageUrl: project.imageUrl || '',
      imageFile: null,
    });
    setShowForm(true);
  };

  const handleImageSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    setFormData((prev) => ({
      ...prev,
      imageUrl: previewUrl,
      imageFile: file,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    const techList = formData.technologies
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);

    const projectPayload = {
      id: editingId || Date.now().toString(),
      title: formData.title.trim(),
      description: formData.description.trim(),
      technologies: techList,
      liveUrl: formData.liveUrl.trim(),
      githubUrl: formData.githubUrl.trim(),
      imageUrl: formData.imageUrl,
      imageFile: formData.imageFile,
    };

    if (editingId && onEditProject) {
      onEditProject(projectPayload);
    } else if (onAddProject) {
      onAddProject(projectPayload);
    }

    resetForm();
  };

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Selected Work</span>
          <h2 className="section-title">My Projects</h2>
          <p className="section-subtitle">
            Showcase your applications, experiments, and builds with screenshots,
            tech stacks, and live links.
          </p>

          {canManage && !showForm && (
            <div className="section-action-bar">
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleOpenAdd}
              >
                <Plus size={18} />
                <span>Add Project</span>
              </button>
            </div>
          )}
        </div>

        {/* Add / Edit Form */}
        {canManage && showForm && (
          <form className="editor-panel" onSubmit={handleSubmit}>
            <div className="editor-panel-header">
              <h3>{editingId ? 'Edit Project' : 'Add New Project'}</h3>
              <button
                type="button"
                className="icon-close-btn"
                onClick={resetForm}
                aria-label="Close form"
              >
                <X size={20} />
              </button>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label htmlFor="proj-title">Project Title *</label>
                <input
                  id="proj-title"
                  type="text"
                  required
                  placeholder="e.g., Smart Desktop Robot Companion"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label htmlFor="proj-tech">Technologies (comma-separated)</label>
                <input
                  id="proj-tech"
                  type="text"
                  placeholder="e.g., React, Python, ESP32, CSS"
                  value={formData.technologies}
                  onChange={(e) =>
                    setFormData({ ...formData, technologies: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="proj-desc">Description</label>
              <textarea
                id="proj-desc"
                rows="3"
                placeholder="Describe what your project does and what problem it solves..."
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
              />
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label htmlFor="proj-live">Live Demo URL</label>
                <input
                  id="proj-live"
                  type="url"
                  placeholder="https://your-project-demo.vercel.app"
                  value={formData.liveUrl}
                  onChange={(e) =>
                    setFormData({ ...formData, liveUrl: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label htmlFor="proj-github">GitHub Repository URL</label>
                <input
                  id="proj-github"
                  type="url"
                  placeholder="https://github.com/username/repo"
                  value={formData.githubUrl}
                  onChange={(e) =>
                    setFormData({ ...formData, githubUrl: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="form-group">
              <label>Project Thumbnail / Screenshot</label>
              <div className="file-upload-row">
                <label className="btn btn-secondary">
                  <Upload size={16} />
                  <span>
                    {formData.imageUrl ? 'Change Thumbnail' : 'Upload Thumbnail'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageSelect}
                    hidden
                  />
                </label>
                {formData.imageUrl && (
                  <img
                    src={formData.imageUrl}
                    alt="Thumbnail preview"
                    className="mini-thumb-preview"
                  />
                )}
              </div>
            </div>

            <div className="editor-panel-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={resetForm}
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {editingId ? 'Save Changes' : 'Save Project'}
              </button>
            </div>
          </form>
        )}

        {/* Projects Grid or Empty State */}
        {projects.length === 0 ? (
          <div className="empty-state-box">
            <div className="empty-state-icon">
              <FolderGit2 size={28} />
            </div>
            <h3>No Projects Added Yet</h3>
            <p>
              Click &ldquo;Add Project&rdquo; above or use the Admin Dashboard
              to showcase your work.
            </p>
          </div>
        ) : (
          <div className="cards-grid">
            {projects.map((project) => (
              <article key={project.id} className="project-card">
                <div className="project-thumb-wrap">
                  {project.imageUrl ? (
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="project-thumb-img"
                    />
                  ) : (
                    <div className="project-thumb-placeholder">
                      <FolderGit2 size={30} />
                      <span>Project Preview</span>
                    </div>
                  )}
                </div>

                <div className="project-card-body">
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">
                    {project.description || 'No description provided yet.'}
                  </p>

                  {project.technologies?.length > 0 && (
                    <div className="tech-tags-row">
                      {project.technologies.map((tech, idx) => (
                        <span key={idx} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="project-links-row">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-btn primary-link"
                      >
                        <ExternalLink size={15} />
                        <span>Live Demo</span>
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-link-btn"
                      >
                        <Github size={15} />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>

                  {canManage && (
                    <div className="card-manage-bar">
                      <button
                        type="button"
                        className="manage-action-btn"
                        onClick={() => handleOpenEdit(project)}
                      >
                        <Edit3 size={14} />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        className="manage-action-btn danger"
                        onClick={() => onDeleteProject(project.id)}
                      >
                        <Trash2 size={14} />
                        <span>Delete</span>
                      </button>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
