import React, { useState, useEffect } from 'react';
import { useAlert } from '../Alert/Alert';
import './forms.css';

const JobForm = ({ onClose, onSuccess, existingJob }) => {
  const [formData, setFormData] = useState({
    jdUrl: '',
    title: '',
    company: '',
    website: '',
    description: '',
    eligibility: '',
    jobType: 'fte',
    jobRole: '',
    salary: { type: 'pa', value: '' },
    companyLogoUrl: '',
    jobMode: 'onsite',
    location: '',
    duration: '',
    skills: [],
    minExperience: ''
  });

  const [skillInput, setSkillInput] = useState('');
  const { showAlert, AlertComponent } = useAlert();

  useEffect(() => {
    if (existingJob) {
      setFormData({
        ...existingJob,
        salary: existingJob.salary || { type: 'pa', value: '' },
        skills: existingJob.skills || [],
      });
    }
  }, [existingJob]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name.startsWith('salary.')) {
      const field = name.split('.')[1];
      setFormData((prev) => ({
        ...prev,
        salary: { ...prev.salary, [field]: value },
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleAddSkill = () => {
    if (skillInput.trim() && !formData.skills.includes(skillInput.trim())) {
      setFormData((prev) => ({
        ...prev,
        skills: [...prev.skills, skillInput.trim()],
      }));
      setSkillInput('');
    }
  };

  const handleRemoveSkill = (skill) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s !== skill),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      ...formData,
      salary: formData.salary?.value
        ? { type: formData.salary.type, value: Number(formData.salary.value) }
        : undefined,
      minExperience: formData.minExperience
        ? Number(formData.minExperience)
        : undefined,
    };

    const url = existingJob
      ? `${import.meta.env.VITE_API_URL}/jobs/${existingJob._id}`
      : `${import.meta.env.VITE_API_URL}/jobs`;

    const method = existingJob ? 'PUT' : 'POST';
    const userInfo = JSON.parse(localStorage.getItem('user-info'));
    try {
      const res = await fetch(url, {
        method,
        headers: { 
          'Content-Type': 'application/json',
          "Authorization": `Bearer ${userInfo.token}`
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error('Failed to submit job');

      const result = await res.json();
      showAlert(`Job ${existingJob ? 'updated' : 'created'} successfully`, 'success');
      onSuccess(result);
      onClose();
    } catch (err) {
      console.error(err);
      showAlert('Something went wrong', 'error');
    }
  };

  return (
    <div className="form-modal-overlay">
      <AlertComponent />
      <div className="form-modal-box">
        <h2>{existingJob ? 'Edit Job' : 'Post New Job'}</h2>

        <form className="form-modal-form" onSubmit={handleSubmit}>
          {/* Title & Company */}
          <div className="form-input-group">
            <input
              className="form-input"
              name="title"
              placeholder="Job Title"
              required
              minLength={2}
              value={formData.title}
              onChange={handleChange}
            />
          </div>
          <div className="form-input-group">
            <input
              className="form-input"
              name="company"
              placeholder="Company Name"
              required
              minLength={2}
              value={formData.company}
              onChange={handleChange}
            />
          </div>

          {/* URLs */}
          <div className="form-input-group">
            <input
              className="form-input"
              name="website"
              placeholder="Company Website (https://...)"
              type="url"
              value={formData.website}
              onChange={handleChange}
            />
          </div>
          <div className="form-input-group">
            <input
              className="form-input"
              name="jdUrl"
              placeholder="Job Description URL (optional)"
              type="url"
              value={formData.jdUrl}
              onChange={handleChange}
            />
          </div>
          <div className="form-input-group">
            <input
              className="form-input"
              name="companyLogoUrl"
              placeholder="Company Logo URL (https://...)"
              type="url"
              value={formData.companyLogoUrl}
              onChange={handleChange}
            />
          </div>

          {/* Job Type & Mode */}
          <div className="form-input-group">
            <select
              className="form-input"
              name="jobType"
              value={formData.jobType}
              onChange={handleChange}
            >
              <option value="fte">Full Time</option>
              <option value="intern">Internship</option>
              <option value="contract">Contract</option>
              <option value="part-time">Part Time</option>
            </select>
          </div>
          <div className="form-input-group">
            <select
              className="form-input"
              name="jobMode"
              value={formData.jobMode}
              onChange={handleChange}
            >
              <option value="onsite">Onsite</option>
              <option value="remote">Remote</option>
              <option value="hybrid">Hybrid</option>
            </select>
          </div>

          {/* Salary */}
          <div className="form-salary-group">
            <input
              className="form-input"
              type="number"
              name="salary.value"
              placeholder="Salary Amount"
              min="0"
              value={formData.salary.value}
              onChange={handleChange}
            />
            <select
              className="form-input"
              name="salary.type"
              value={formData.salary.type}
              onChange={handleChange}
            >
              <option value="pa">Per Annum</option>
              <option value="pm">Per Month</option>
              <option value="fixed">Fixed</option>
            </select>
          </div>

          {/* Optional Info */}
          <div className="form-input-group">
            <input
              className="form-input"
              name="jobRole"
              placeholder="Job Role"
              value={formData.jobRole}
              onChange={handleChange}
            />
          </div>
          <div className="form-input-group">
            <input
              className="form-input"
              name="location"
              placeholder="Location"
              value={formData.location}
              onChange={handleChange}
            />
          </div>
          <div className="form-input-group">
            <input
              className="form-input"
              name="duration"
              placeholder="Duration (e.g., 6 months)"
              value={formData.duration}
              onChange={handleChange}
            />
          </div>
          <div className="form-input-group">
            <input
              className="form-input"
              name="eligibility"
              placeholder="Eligibility (optional)"
              value={formData.eligibility}
              onChange={handleChange}
            />
          </div>

          {/* Min Experience */}
          <div className="form-input-group">
            <input
              className="form-input"
              type="number"
              name="minExperience"
              placeholder="Minimum Experience (in years)"
              min="0"
              value={formData.minExperience}
              onChange={handleChange}
            />
          </div>

          {/* Skills */}
          <div className="form-input-group">
            <div className="skills-input">
              <input
                className="form-input"
                placeholder="Add Skill"
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddSkill())}
              />
              <button
                type="button"
                className="form-btn form-btn-small"
                onClick={handleAddSkill}
              >
                Add
              </button>
            </div>
            <div className="skills-list">
              {formData.skills.map((skill) => (
                <span key={skill} className="skill-tag">
                  {skill}{' '}
                  <button type="button" onClick={() => handleRemoveSkill(skill)}>
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="form-input-group">
            <textarea
              className="form-input form-textarea"
              name="description"
              placeholder="Job Description (optional)"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          {/* Actions */}
          <div className="form-actions">
            <button type="submit" className="form-btn form-btn-primary">
              {existingJob ? 'Update' : 'Create'}
            </button>
            <button
              type="button"
              className="form-btn form-btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JobForm;