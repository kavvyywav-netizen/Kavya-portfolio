import React, { useState } from 'react';
import Navbar from './components/Navbar.jsx';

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
              <p>We will build the full upload & management system here in Stage 6.</p>
            </div>
          </div>
        </main>
      ) : (
        <main>
          <section id="home" className="section">
            <div className="container">
              <div className="placeholder-card">
                <h2>Home Section</h2>
                <p>Ready for Stage 3.</p>
              </div>
            </div>
          </section>

          <section id="about" className="section section-alt">
            <div className="container">
              <div className="placeholder-card">
                <h2>About Me Section</h2>
                <p>Ready for Stage 3.</p>
              </div>
            </div>
          </section>

          <section id="projects" className="section">
            <div className="container">
              <div className="placeholder-card">
                <h2>Projects Section</h2>
                <p>Ready for Stage 4.</p>
              </div>
            </div>
          </section>

          <section id="certifications" className="section section-alt">
            <div className="container">
              <div className="placeholder-card">
                <h2>Certifications Section</h2>
                <p>Ready for Stage 4.</p>
              </div>
            </div>
          </section>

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
