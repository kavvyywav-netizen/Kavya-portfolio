import React, { useState } from 'react';
import { Sparkles, Plus, X, Layers } from 'lucide-react';

export default function Skills({
  skills,
  canManage,
  onAddSkill,
  onRemoveSkill,
}) {
  const [skillName, setSkillName] = useState('');
  const [category, setCategory] = useState('Core');

  const handleAdd = (e) => {
    e.preventDefault();
    const cleaned = skillName.trim();
    if (!cleaned || !onAddSkill) return;

    onAddSkill({
      id: Date.now().toString(),
      name: cleaned,
      category: category.trim() || 'General',
    });

    setSkillName('');
  };

  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Capabilities</span>
          <h2 className="section-title">My Skills</h2>
          <p className="section-subtitle">
            Languages, frameworks, tools, and areas of expertise—add or remove
            skills anytime.
          </p>
        </div>

        {canManage && (
          <form className="skill-add-bar" onSubmit={handleAdd}>
            <input
              type="text"
              placeholder="Add a skill (e.g., React, Python, UI Design)..."
              value={skillName}
              onChange={(e) => setSkillName(e.target.value)}
              className="skill-input"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="skill-select"
              aria-label="Skill category"
            >
              <option value="Frontend">Frontend</option>
              <option value="AI & Data">AI &amp; Data</option>
              <option value="Hardware & IoT">Hardware &amp; IoT</option>
              <option value="Tools">Tools</option>
              <option value="Core">Core</option>
            </select>
            <button type="submit" className="btn btn-primary">
              <Plus size={17} />
              <span>Add Skill</span>
            </button>
          </form>
        )}

        {skills.length === 0 ? (
          <div className="empty-state-box">
            <div className="empty-state-icon">
              <Layers size={28} />
            </div>
            <h3>No Skills Added Yet</h3>
            <p>
              Use the input above or the Admin Dashboard to add your skills.
            </p>
          </div>
        ) : (
          <div className="skills-tags-grid">
            {skills.map((skill) => {
              const label = typeof skill === 'string' ? skill : skill.name;
              const cat = typeof skill === 'string' ? null : skill.category;
              const id = typeof skill === 'string' ? skill : skill.id;

              return (
                <div key={id} className="skill-pill-card">
                  <Sparkles size={15} className="skill-pill-icon" />
                  <span className="skill-pill-name">{label}</span>
                  {cat && <span className="skill-pill-cat">{cat}</span>}

                  {canManage && onRemoveSkill && (
                    <button
                      type="button"
                      className="skill-remove-btn"
                      onClick={() => onRemoveSkill(id)}
                      aria-label={`Remove ${label}`}
                      title={`Remove ${label}`}
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
