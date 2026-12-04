import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar.jsx';
import Home from './components/Home.jsx';
import About from './components/About.jsx';
import Projects from './components/Projects.jsx';
import Certifications from './components/Certifications.jsx';
import Resume from './components/Resume.jsx';
import Skills from './components/Skills.jsx';
import Contact from './components/Contact.jsx';
import AdminDashboard from './components/AdminDashboard.jsx';
import AdminLogin from './components/AdminLogin.jsx';
import TinyAiBuddy from './components/TinyAiBuddy.jsx';
import { supabase, isSupabaseConfigured } from './lib/supabaseClient.js';

const EMPTY_PROFILE = {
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
};

export default function App() {
  const [isAdminView, setIsAdminView] = useState(false);
  const [localPreviewMode, setLocalPreviewMode] = useState(false);
  const [profile, setProfile] = useState(EMPTY_PROFILE);
  const [projects, setProjects] = useState([]);
  const [certifications, setCertifications] = useState([]);
  const [skills, setSkills] = useState([]);
  const [sessionUser, setSessionUser] = useState(null);

  const canManage = Boolean(sessionUser) || (!isSupabaseConfigured && localPreviewMode);

  const loadPortfolioData = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase) return;

    const { data: profileRow } = await supabase
      .from('portfolio_profile')
      .select('*')
      .eq('id', 'main')
      .maybeSingle();

    if (profileRow) {
      setProfile({
        fullName: profileRow.full_name || '',
        headline: profileRow.headline || '',
        shortIntro: profileRow.short_intro || '',
        biography: profileRow.biography || '',
        education: profileRow.education || '',
        interests: profileRow.interests || '',
        avatarUrl: profileRow.avatar_url || '',
        resumeUrl: profileRow.resume_url || '',
        resumeFileName: profileRow.resume_file_name || '',
        email: profileRow.email || '',
        linkedin: profileRow.linkedin || '',
        github: profileRow.github || '',
      });
    }

    const { data: projectRows } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });

    if (projectRows) {
      setProjects(
        projectRows.map((p) => ({
          id: p.id,
          title: p.title,
          description: p.description || '',
          technologies: Array.isArray(p.technologies) ? p.technologies : [],
          liveUrl: p.live_url || '',
          githubUrl: p.github_url || '',
          imageUrl: p.image_url || '',
        }))
      );
    }

    const { data: certRows } = await supabase
      .from('certifications')
      .select('*')
      .order('created_at', { ascending: false });

    if (certRows) {
      setCertifications(
        certRows.map((c) => ({
          id: c.id,
          name: c.name,
          issuer: c.issuer || '',
          issueDate: c.issue_date || '',
          fileUrl: c.file_url || '',
          fileType: c.file_type || 'image',
        }))
      );
    }

    const { data: skillRows } = await supabase
      .from('skills')
      .select('*')
      .order('created_at', { ascending: true });

    if (skillRows) {
      setSkills(
        skillRows.map((s) => ({
          id: s.id,
          name: s.name,
          category: s.category || 'Core',
        }))
      );
    }
  }, []);

  useEffect(() => {
    loadPortfolioData();

    if (!isSupabaseConfigured || !supabase) return;

    supabase.auth.getSession().then(({ data }) => {
      setSessionUser(data?.session?.user ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSessionUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, [loadPortfolioData]);

  const handleSignOut = async () => {
    setLocalPreviewMode(false);
    if (supabase) {
      await supabase.auth.signOut();
    }
    setSessionUser(null);
    setIsAdminView(false);
  };

  const uploadAssetToStorage = async (folder, file) => {
    if (!file) return '';
    if (!isSupabaseConfigured || !supabase) {
      return URL.createObjectURL(file);
    }

    const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const filePath = `${folder}/${Date.now()}_${safeName}`;

    const { error: uploadError } = await supabase.storage
      .from('portfolio-assets')
      .upload(filePath, file, { upsert: true });

    if (uploadError) {
      console.error('Storage upload error:', uploadError.message);
      return URL.createObjectURL(file);
    }

    const { data } = supabase.storage
      .from('portfolio-assets')
      .getPublicUrl(filePath);

    return data?.publicUrl || '';
  };

  const handleSaveProfile = async (nextProfile) => {
    setProfile(nextProfile);

    if (!isSupabaseConfigured || !supabase || !sessionUser) return;

    await supabase.from('portfolio_profile').upsert({
      id: 'main',
      full_name: nextProfile.fullName || '',
      headline: nextProfile.headline || '',
      short_intro: nextProfile.shortIntro || '',
      biography: nextProfile.biography || '',
      education: nextProfile.education || '',
      interests: nextProfile.interests || '',
      avatar_url: nextProfile.avatarUrl || '',
      resume_url: nextProfile.resumeUrl || '',
      resume_file_name: nextProfile.resumeFileName || '',
      email: nextProfile.email || '',
      linkedin: nextProfile.linkedin || '',
      github: nextProfile.github || '',
      updated_at: new Date().toISOString(),
    });
  };

  const handleUploadAvatar = async (file) => {
    if (!file) return;
    const publicUrl = await uploadAssetToStorage('avatars', file);
    const updated = { ...profile, avatarUrl: publicUrl };
    await handleSaveProfile(updated);
  };

  const handleUploadResume = async (input) => {
    if (!input) return;

    if (input instanceof File) {
      const publicUrl = await uploadAssetToStorage('resumes', input);
      const updated = {
        ...profile,
        resumeUrl: publicUrl,
        resumeFileName: input.name,
      };
      await handleSaveProfile(updated);
      return;
    }

    if (input.resumeFile) {
      const publicUrl = await uploadAssetToStorage('resumes', input.resumeFile);
      const updated = {
        ...profile,
        resumeUrl: publicUrl,
        resumeFileName: input.resumeFileName || input.resumeFile.name,
      };
      await handleSaveProfile(updated);
    } else {
      const updated = {
        ...profile,
        resumeUrl: input.resumeUrl,
        resumeFileName: input.resumeFileName,
      };
      await handleSaveProfile(updated);
    }
  };

  const handleAddProject = async (newProject) => {
    let imageUrl = newProject.imageUrl || '';
    if (newProject.imageFile) {
      imageUrl = await uploadAssetToStorage('projects', newProject.imageFile);
    }

    const cleanProject = {
      title: newProject.title,
      description: newProject.description || '',
      technologies: newProject.technologies || [],
      liveUrl: newProject.liveUrl || '',
      githubUrl: newProject.githubUrl || '',
      imageUrl,
    };

    if (!isSupabaseConfigured || !supabase || !sessionUser) {
      setProjects((prev) => [
        { ...cleanProject, id: Date.now().toString() },
        ...prev,
      ]);
      return;
    }

    const { data, error } = await supabase
      .from('projects')
      .insert({
        title: cleanProject.title,
        description: cleanProject.description,
        technologies: cleanProject.technologies,
        live_url: cleanProject.liveUrl,
        github_url: cleanProject.githubUrl,
        image_url: cleanProject.imageUrl,
      })
      .select()
      .single();

    if (!error && data) {
      setProjects((prev) => [
        {
          id: data.id,
          title: data.title,
          description: data.description || '',
          technologies: Array.isArray(data.technologies)
            ? data.technologies
            : [],
          liveUrl: data.live_url || '',
          githubUrl: data.github_url || '',
          imageUrl: data.image_url || '',
        },
        ...prev,
      ]);
    }
  };

  const handleEditProject = async (updatedProject) => {
    let imageUrl = updatedProject.imageUrl || '';
    if (updatedProject.imageFile) {
      imageUrl = await uploadAssetToStorage(
        'projects',
        updatedProject.imageFile
      );
    }

    const cleanProject = {
      id: updatedProject.id,
      title: updatedProject.title,
      description: updatedProject.description || '',
      technologies: updatedProject.technologies || [],
      liveUrl: updatedProject.liveUrl || '',
      githubUrl: updatedProject.githubUrl || '',
      imageUrl,
    };

    setProjects((prev) =>
      prev.map((item) => (item.id === cleanProject.id ? cleanProject : item))
    );

    if (!isSupabaseConfigured || !supabase || !sessionUser) return;

    await supabase
      .from('projects')
      .update({
        title: cleanProject.title,
        description: cleanProject.description,
        technologies: cleanProject.technologies,
        live_url: cleanProject.liveUrl,
        github_url: cleanProject.githubUrl,
        image_url: cleanProject.imageUrl,
      })
      .eq('id', cleanProject.id);
  };

  const handleDeleteProject = async (projectId) => {
    setProjects((prev) => prev.filter((item) => item.id !== projectId));
    if (!isSupabaseConfigured || !supabase || !sessionUser) return;
    await supabase.from('projects').delete().eq('id', projectId);
  };

  const handleAddCertification = async (newCert) => {
    let fileUrl = newCert.fileUrl || '';
    if (newCert.fileObj) {
      fileUrl = await uploadAssetToStorage('certifications', newCert.fileObj);
    }

    const cleanCert = {
      name: newCert.name,
      issuer: newCert.issuer || '',
      issueDate: newCert.issueDate || '',
      fileUrl,
      fileType: newCert.fileType || 'image',
    };

    if (!isSupabaseConfigured || !supabase || !sessionUser) {
      setCertifications((prev) => [
        { ...cleanCert, id: Date.now().toString() },
        ...prev,
      ]);
      return;
    }

    const { data, error } = await supabase
      .from('certifications')
      .insert({
        name: cleanCert.name,
        issuer: cleanCert.issuer,
        issue_date: cleanCert.issueDate,
        file_url: cleanCert.fileUrl,
        file_type: cleanCert.fileType,
      })
      .select()
      .single();

    if (!error && data) {
      setCertifications((prev) => [
        {
          id: data.id,
          name: data.name,
          issuer: data.issuer || '',
          issueDate: data.issue_date || '',
          fileUrl: data.file_url || '',
          fileType: data.file_type || 'image',
        },
        ...prev,
      ]);
    }
  };

  const handleDeleteCertification = async (certId) => {
    setCertifications((prev) => prev.filter((item) => item.id !== certId));
    if (!isSupabaseConfigured || !supabase || !sessionUser) return;
    await supabase.from('certifications').delete().eq('id', certId);
  };

  const handleAddSkill = async (newSkill) => {
    if (!isSupabaseConfigured || !supabase || !sessionUser) {
      setSkills((prev) => [...prev, newSkill]);
      return;
    }

    const { data, error } = await supabase
      .from('skills')
      .insert({
        name: newSkill.name,
        category: newSkill.category || 'Core',
      })
      .select()
      .single();

    if (!error && data) {
      setSkills((prev) => [
        ...prev,
        {
          id: data.id,
          name: data.name,
          category: data.category || 'Core',
        },
      ]);
    }
  };

  const handleRemoveSkill = async (skillId) => {
    setSkills((prev) => prev.filter((item) => item.id !== skillId));
    if (!isSupabaseConfigured || !supabase || !sessionUser) return;
    await supabase.from('skills').delete().eq('id', skillId);
  };

  return (
    <div className="app-wrapper">
      <Navbar
        brandName={profile.fullName}
        isAdminView={isAdminView}
        onToggleAdmin={setIsAdminView}
      />

      {isAdminView ? (
        canManage ? (
          <AdminDashboard
            profile={profile}
            projects={projects}
            certifications={certifications}
            skills={skills}
            sessionUser={sessionUser}
            onSignOut={handleSignOut}
            onSaveProfile={handleSaveProfile}
            onUploadAvatar={handleUploadAvatar}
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
          <AdminLogin
            onLoginSuccess={(user) => setSessionUser(user)}
            onDemoBypass={() => setLocalPreviewMode(true)}
          />
        )
      ) : (
        <main>
          <Home
            profile={profile}
            onQuickPhotoUpload={canManage ? handleUploadAvatar : null}
          />

          <About
            profile={profile}
            onUpdateProfile={canManage ? handleSaveProfile : null}
            onQuickPhotoUpload={canManage ? handleUploadAvatar : null}
          />

          <Projects
            projects={projects}
            canManage={canManage}
            onAddProject={handleAddProject}
            onEditProject={handleEditProject}
            onDeleteProject={handleDeleteProject}
          />

          <Certifications
            certifications={certifications}
            canManage={canManage}
            onAddCertification={handleAddCertification}
            onDeleteCertification={handleDeleteCertification}
          />

          <Resume
            profile={profile}
            canManage={canManage}
            onUploadResume={handleUploadResume}
          />

          <Skills
            skills={skills}
            canManage={canManage}
            onAddSkill={handleAddSkill}
            onRemoveSkill={handleRemoveSkill}
          />

          <Contact
            profile={profile}
            canManage={canManage}
            onUpdateContact={handleSaveProfile}
          />
        </main>
      )}

      <TinyAiBuddy
        profile={profile}
        projects={projects}
        certifications={certifications}
        skills={skills}
      />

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
