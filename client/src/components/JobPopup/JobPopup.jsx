import React from 'react';
import './jobpopup.css';

const JobPopup = ({ job, onClose }) => {
  if (!job) return null;

  const salaryLPA = job.salary?.value
    ? `₹${(job.salary.value / 100000).toFixed(2)} LPA`
    : 'N/A';

  return (
    <div className="job-popup-overlay" onClick={onClose}>
      <div
        className="job-popup-container"
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={onClose}>
          ×
        </button>

        {/* Header Section */}
        <div className="job-popup-header">
          <div className="company-logo-container">
            <img
              src={job.companyLogoUrl || 'https://via.placeholder.com/80'}
              alt={`${job.company} logo`}
              className="company-logo"
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/80';
              }}
            />
          </div>
          <div className="job-title-container">
            <h2 className="job-role">{job.title || job.jobRole}</h2>
            <h3 className="company-name">{job.company}</h3>
            {job.website && (
              <a
                href={job.website}
                target="_blank"
                rel="noreferrer"
                className="company-link"
              >
                Visit Company Website ↗
              </a>
            )}
          </div>
        </div>

        {/* Job Details */}
        <div className="job-details-grid">
          <div className="detail-item">
            <span className="detail-label">Job Role:</span>
            <span className="detail-value">{job.jobRole || 'N/A'}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Location:</span>
            <span className="detail-value">{job.location || 'N/A'}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Job Mode:</span>
            <span className="detail-value">{job.jobMode || 'N/A'}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Job Type:</span>
            <span className="detail-value">{job.jobType?.toUpperCase() || 'N/A'}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Salary:</span>
            <span className="detail-value">{salaryLPA}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Duration:</span>
            <span className="detail-value">{job.duration ? `${job.duration} months` : 'N/A'}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Experience Required:</span>
            <span className="detail-value">
              {job.minExperience ? `${job.minExperience}+ years` : 'Fresher / N/A'}
            </span>
          </div>
          {job.eligibility && (
            <div className="detail-item">
              <span className="detail-label">Eligibility:</span>
              <span className="detail-value">{job.eligibility}</span>
            </div>
          )}
        </div>

        {/* Skills */}
        {job.skills?.length > 0 && (
          <div className="skills-section">
            <h4 className="section-title">Required Skills</h4>
            <div className="skills-list">
              {job.skills.map((skill, index) => (
                <span key={index} className="skill-badge">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Description */}
        {job.description && (
          <div className="job-description">
            <h4 className="section-title">Job Description</h4>
            <p className="description-content">{job.description}</p>
          </div>
        )}

        {/* JD URL Link */}
        {job.jdUrl && (
          <div className="jd-link-section">
            <a
              href={job.jdUrl}
              target="_blank"
              rel="noreferrer"
              className="jd-link-btn"
            >
              View Full Job Description ↗
            </a>
          </div>
        )}
      </div>
    </div>
  );
};

export default JobPopup;