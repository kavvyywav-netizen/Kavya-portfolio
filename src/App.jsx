import React, { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Home from './components/Home.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Certifications from './components/Certifications.jsx';

export default function App() {
  const [isAdminView, setIsAdminView] = useState(false);

  // Master portfolio state (will be connected to Supabase in Stage 7)
  const [profile, setProfile] = useState({
    fullName: '',
    headline: '',
    shortIntro: '',
    biography: '',
    education: '',
    interests: '',
    avatarUrl: '',
    resumeUrl: '',
    resumeFileName: '',
    email: '',
    linkedin: '',
    github: '',
  });

  const [projects, setProjects] = useState([]);
  const [certifications, setCertifications] = useState([]);

  const handleQuickPhotoUpload = (file) => {
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    setProfile((prev) => ({
      ...prev,
      avatarUrl: previewUrl,
    }));
  };

  // Project handlers
  const handleAddProject = (newProject) => {
    setProjects((prev) => [newProject, ...prev]);
  };

  const handleEditProject = (updatedProject) => {
    setProjects((prev) =>
      prev.map((item) =>
        item.id === updatedProject.id ? updatedProject : item
      )
    );
  };

  const handleDeleteProject = (projectId) => {
    setProjects((prev) => prev.filter((item) => item.id !== projectId));
  };

  // Certification handlers
  const handleAddCertification = (newCert) => {
    setCertifications((prev) => [newCert, ...prev]);
  };

  const handleDeleteCertification = (certId) => {
    setCertifications((prev) => prev.filter((item) => item.id !== certId));
  };

  return (
    <div className="app-wrapper">
      <Navbar
        brandName={profile.fullName}
        isAdminView={isAdminView}
        onToggleAdmin={setIsAdminView}
      />

      {isAdminView ? (
        <main className="section">
          <div className="container">
            <div className="placeholder-card">
              <h2>Admin Dashboard</h2>
              <p>We will build the full upload &amp; management system here in Stage 6.</p>
            </div>
          </div>
        </main>
      ) : (
        <main>
          <Home
            profile={profile}
            onQuickPhotoUpload={handleQuickPhotoUpload}
          />

          <About
            profile={profile}
            onUpdateProfile={setProfile}
            onQuickPhotoUpload={handleQuickPhotoUpload}
          />

          <Projects
            projects={projects}
            canManage={true}
            onAddProject={handleAddProject}
            onEditProject={handleEditProject}
            onDeleteProject={handleDeleteProject}
          />

          <Certifications
            certifications={certifications}
            canManage={true}
            onAddCertification={handleAddCertification}
            onDeleteCertification={handleDeleteCertification}
          />

          <section id="resume" className="section">
            <div className="container">
              <div className="placeholder-card">
                <h2>Resume Section</h2>
                <p>Ready for Stage 5.</p>
              </div>
            </div>
          </section>

          <section id="skills" className="section section-alt">
            <div className="container">
              <div className="placeholder-card">
                <h2>Skills Section</h2>
                <p>Ready for Stage 5.</p>
              </div>
            </div>
          </section>

          <section id="contact" className="section">
            <div className="container">
              <div className="placeholder-card">
                <h2>Contact Section</h2>
                <p>Ready for Stage 5.</p>
              </div>
            </div>
          </section>
        </main>
      )}

      <footer className="footer">
        <div className="container">
          <p>
            © {new Date().getFullYear()} {profile.fullName || 'Your Name'}. Built with care.
          </p>
        </div>
      </footer>
    </div>
  );
}
