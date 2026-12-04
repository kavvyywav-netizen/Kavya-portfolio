import React, { useState } from 'react';
import Navbar from './components/Navbar.jsx';
import Home from './components/Home.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Certifications from './components/Certifications.jsx';
import Resume from './components/Resume.jsx';
import Skills from './components/Skills.jsx';
import Contact from './components/Contact.jsx';
import AdminDashboard from './components/AdminDashboard.jsx';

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

  const handleUploadResume = (input) => {
    if (!input) return;
    if (input instanceof File) {
      setProfile((prev) => ({
        ...prev,
        resumeUrl: URL.createObjectURL(input),
        resumeFileName: input.name,
      }));
    } else {
      setProfile((prev) => ({
        ...prev,
        resumeUrl: input.resumeUrl,
        resumeFileName: input.resumeFileName,
      }));
    }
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
        <AdminDashboard
          profile={profile}
          projects={projects}
          certifications={certifications}
          skills={skills}
          sessionUser={null}
          onSignOut={null}
          onSaveProfile={setProfile}
          onUploadAvatar={handleQuickPhotoUpload}
          onUploadResume={handleUploadResume}
          onAddProject={handleAddProject}
          onEditProject={handleEditProject}
          onDeleteProject={handleDeleteProject}
          onAddCertification={handleAddCertification}
          onDeleteCertification={handleDeleteCertification}
          onAddSkill={handleAddSkill}
          onRemoveSkill={handleRemoveSkill}
        />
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
