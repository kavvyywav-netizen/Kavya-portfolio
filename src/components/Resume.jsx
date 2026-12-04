import React, { useState } from 'react';
import {
  FileText,
  Upload,
  RefreshCw,
  Eye,
  Download,
  X,
} from 'lucide-react';

export default function Resume({ profile, canManage, onUploadResume }) {
  const [viewerOpen, setViewerOpen] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const resumeUrl = URL.createObjectURL(file);
    if (onUploadResume) {
      onUploadResume({
        resumeUrl,
        resumeFileName: file.name,
        resumeFile: file,
      });
    }
  };

  return (
    <section id="resume" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Curriculum Vitae</span>
          <h2 className="section-title">My Resume</h2>
          <p className="section-subtitle">
            Upload your latest PDF resume to let recruiters and visitors view or
            download it anytime.
          </p>
        </div>

        <div className="resume-card">
          <div className="resume-card-top">
            <div className="resume-icon-wrap">
              <FileText size={30} />
            </div>

            <div className="resume-info">
              <h3>
                {profile.resumeFileName
                  ? profile.resumeFileName
                  : 'No Resume Uploaded Yet'}
              </h3>
              <p>
                {profile.resumeUrl
                  ? 'PDF ready for viewing and download.'
                  : 'Upload a PDF file to enable view and download buttons.'}
              </p>
            </div>
          </div>

          <div className="resume-actions-row">
            {profile.resumeUrl && (
              <>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setViewerOpen(true)}
                >
                  <Eye size={17} />
                  <span>View Resume</span>
                </button>

                <a
                  href={profile.resumeUrl}
                  download={profile.resumeFileName || 'Kavya_Resume.pdf'}
                  className="btn btn-primary"
                >
                  <Download size={17} />
                  <span>Download PDF</span>
                </a>
              </>
            )}

            {canManage && (
              <label className="btn btn-secondary">
                {profile.resumeUrl ? (
                  <>
                    <RefreshCw size={16} />
                    <span>Replace Resume</span>
                  </>
                ) : (
                  <>
                    <Upload size={16} />
                    <span>Upload Resume PDF</span>
                  </>
                )}
                <input
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handleFileChange}
                  hidden
                />
              </label>
            )}
          </div>
        </div>

        {/* Resume Viewer Modal */}
        {viewerOpen && profile.resumeUrl && (
          <div
            className="modal-backdrop"
            onClick={() => setViewerOpen(false)}
            role="dialog"
            aria-modal="true"
          >
            <div
              className="modal-card resume-modal-card"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <div>
                  <h3>{profile.resumeFileName || 'Resume Preview'}</h3>
                  <p className="modal-sub">PDF Document Viewer</p>
                </div>
                <button
                  type="button"
                  className="icon-close-btn"
                  onClick={() => setViewerOpen(false)}
                  aria-label="Close resume viewer"
                >
                  <X size={22} />
                </button>
              </div>

              <div className="modal-body">
                <iframe
                  src={profile.resumeUrl}
                  title="Resume PDF Viewer"
                  className="resume-iframe"
                />
                <div className="resume-modal-footer">
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    Open in New Tab
                  </a>
                  <a
                    href={profile.resumeUrl}
                    download={profile.resumeFileName || 'Kavya_Resume.pdf'}
                    className="btn btn-primary"
                  >
                    <Download size={16} />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
