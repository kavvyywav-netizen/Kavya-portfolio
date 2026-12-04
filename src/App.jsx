import React, { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Home from './components/Home.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Certifications from './components/Certifications.jsx';
import Resume from './components/Resume.jsx';
import Skills from './components/Skills.jsx';
import Contact from './components/Contact.jsx';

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
  const [skills, setSkills] = useState([]);

  const handleQuickPhotoUpload = (file) => {
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    setProfile((prev) => ({
      ...prev,
      avatarUrl: previewUrl,
    }));
  };

  const handleUploadResume = ({ resumeUrl, resumeFileName }) => {
    setProfile((prev) => ({
      ...prev,
      resumeUrl,
      resumeFileName,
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

  // Skill handlers
  const handleAddSkill = (newSkill) => {
    setSkills((prev) => [...prev, newSkill]);
  };

  const handleRemoveSkill = (skillId) => {
    setSkills((prev) => prev.filter((item) => item.id !== skillId));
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

          <Resume
            profile={profile}
            canManage={true}
            onUploadResume={handleUploadResume}
          />

          <Skills
            skills={skills}
            canManage={true}
            onAddSkill={handleAddSkill}
            onRemoveSkill={handleRemoveSkill}
          />

          <Contact
            profile={profile}
            canManage={true}
            onUpdateContact={setProfile}
          />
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
