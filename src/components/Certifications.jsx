import React, { useState } from 'react';
import {
  Award,
  Plus,
  Upload,
  Eye,
  Trash2,
  FileText,
  Calendar,
  Building2,
  X,
} from 'lucide-react';

export default function Certifications({
  certifications,
  canManage,
  onAddCertification,
  onDeleteCertification,
}) {
  const [showForm, setShowForm] = useState(false);
  const [previewCert, setPreviewCert] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    issuer: '',
    issueDate: '',
    fileUrl: '',
    fileType: '',
    fileObj: null,
  });

  const resetForm = () => {
    setFormData({
      name: '',
      issuer: '',
      issueDate: '',
      fileUrl: '',
      fileType: '',
      fileObj: null,
    });
    setShowForm(false);
  };

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    const isPdf =
      file.type === 'application/pdf' ||
      file.name.toLowerCase().endsWith('.pdf');

    setFormData((prev) => ({
      ...prev,
      fileUrl: objectUrl,
      fileType: isPdf ? 'pdf' : 'image',
      fileObj: file,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    const newCert = {
      id: Date.now().toString(),
      name: formData.name.trim(),
      issuer: formData.issuer.trim(),
      issueDate: formData.issueDate.trim(),
      fileUrl: formData.fileUrl,
      fileType: formData.fileType || 'image',
      fileObj: formData.fileObj,
    };

    if (onAddCertification) {
      onAddCertification(newCert);
    }

    resetForm();
  };

  return (
    <section id="certifications" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Credentials</span>
          <h2 className="section-title">Certifications</h2>
          <p className="section-subtitle">
            Verified courses, bootcamps, and technical achievements displayed in
            an organized gallery.
          </p>

          {canManage && !showForm && (
            <div className="section-action-bar">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setShowForm(true)}
              >
                <Plus size={18} />
                <span>Add Certificate</span>
              </button>
            </div>
          )}
        </div>

        {/* Add Certificate Form */}
        {canManage && showForm && (
          <form className="editor-panel" onSubmit={handleSubmit}>
            <div className="editor-panel-header">
              <h3>Upload New Certificate</h3>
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
                <label htmlFor="cert-name">Certificate Name *</label>
                <input
                  id="cert-name"
                  type="text"
                  required
                  placeholder="e.g., Generative AI Fundamentals"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label htmlFor="cert-issuer">Issuing Organization *</label>
                <input
                  id="cert-issuer"
                  type="text"
                  required
                  placeholder="e.g., Google Cloud / Coursera"
                  value={formData.issuer}
                  onChange={(e) =>
                    setFormData({ ...formData, issuer: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="form-grid-2">
              <div className="form-group">
                <label htmlFor="cert-date">Issue Date</label>
                <input
                  id="cert-date"
                  type="text"
                  placeholder="e.g., November 2026"
                  value={formData.issueDate}
                  onChange={(e) =>
                    setFormData({ ...formData, issueDate: e.target.value })
                  }
                />
              </div>

              <div className="form-group">
                <label>Certificate File (Image or PDF)</label>
                <div className="file-upload-row">
                  <label className="btn btn-secondary">
                    <Upload size={16} />
                    <span>
                      {formData.fileUrl ? 'File Selected ✓' : 'Choose Image / PDF'}
                    </span>
                    <input
                      type="file"
                      accept="image/*,application/pdf"
                      onChange={handleFileSelect}
                      hidden
                    />
                  </label>
                </div>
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
                Save Certificate
              </button>
            </div>
          </form>
        )}

        {/* Certificates Gallery or Empty State */}
        {certifications.length === 0 ? (
          <div className="empty-state-box">
            <div className="empty-state-icon">
              <Award size={28} />
            </div>
            <h3>No Certifications Added Yet</h3>
            <p>
              Upload certificate images or PDFs anytime to build your credential
              gallery.
            </p>
          </div>
        ) : (
          <div className="cards-grid">
            {certifications.map((cert) => (
              <article key={cert.id} className="cert-card">
                <div className="cert-preview-box">
                  {cert.fileUrl && cert.fileType !== 'pdf' ? (
                    <img
                      src={cert.fileUrl}
                      alt={cert.name}
                      className="cert-preview-img"
                    />
                  ) : (
                    <div className="cert-pdf-badge">
                      <FileText size={32} />
                      <span>
                        {cert.fileType === 'pdf'
                          ? 'PDF Certificate'
                          : 'Certificate'}
                      </span>
                    </div>
                  )}
                </div>

                <div className="cert-card-body">
                  <h3 className="cert-title">{cert.name}</h3>

                  {cert.issuer && (
                    <p className="cert-meta">
                      <Building2 size={14} />
                      <span>{cert.issuer}</span>
                    </p>
                  )}

                  {cert.issueDate && (
                    <p className="cert-meta">
                      <Calendar size={14} />
                      <span>{cert.issueDate}</span>
                    </p>
                  )}

                  <div className="cert-actions-row">
                    {cert.fileUrl && (
                      <button
                        type="button"
                        className="project-link-btn primary-link"
                        onClick={() => setPreviewCert(cert)}
                      >
                        <Eye size={15} />
                        <span>View</span>
                      </button>
                    )}

                    {canManage && (
                      <button
                        type="button"
                        className="manage-action-btn danger"
                        onClick={() => onDeleteCertification(cert.id)}
                      >
                        <Trash2 size={14} />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Certificate Lightbox Modal */}
        {previewCert && (
          <div
            className="modal-backdrop"
            onClick={() => setPreviewCert(null)}
            role="dialog"
            aria-modal="true"
          >
            <div
              className="modal-card"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <div>
                  <h3>{previewCert.name}</h3>
                  <p className="modal-sub">
                    {previewCert.issuer}{' '}
                    {previewCert.issueDate ? `• ${previewCert.issueDate}` : ''}
                  </p>
                </div>
                <button
                  type="button"
                  className="icon-close-btn"
                  onClick={() => setPreviewCert(null)}
                  aria-label="Close preview"
                >
                  <X size={22} />
                </button>
              </div>

              <div className="modal-body">
                {previewCert.fileType === 'pdf' ? (
                  <div className="pdf-modal-fallback">
                    <iframe
                      src={previewCert.fileUrl}
                      title={previewCert.name}
                      className="pdf-iframe"
                    />
                    <a
                      href={previewCert.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      Open PDF in New Tab
                    </a>
                  </div>
                ) : (
                  <img
                    src={previewCert.fileUrl}
                    alt={previewCert.name}
                    className="modal-full-img"
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
