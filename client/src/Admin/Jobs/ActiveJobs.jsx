import React, { useState } from 'react';
import { useGlobalData } from '../../GlobalDataContext';
import { useAlert } from '../../components/Alert/Alert';
import './activejobs.css';
import JobForm from '../../components/Forms/JobForm';

const ActiveJobs = () => {
  const { jobs, loading, refetch, candidates } = useGlobalData();
  const { showAlert, AlertComponent } = useAlert();
  const [showForm, setShowForm] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showApplications, setShowApplications] = useState(false);
  const [jobApplications, setJobApplications] = useState([]);
  const [selectedJobForApps, setSelectedJobForApps] = useState(null);

  // ---- Edit Job ----
  const handleEdit = (job) => {
    setSelectedJob(job);
    setShowForm(true);
  };

  // ---- Delete Job ----
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this job?');
    if (!confirmDelete) return;

    const userInfo = JSON.parse(localStorage.getItem('user-info'));
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/jobs/${id}`, {
        method: 'DELETE',
        headers: {
          "Authorization": `Bearer ${userInfo.token}`
        }
      });
      if (res.ok) {
        refetch();
        showAlert('Job deleted successfully!', 'success');
      } else {
        showAlert('Failed to delete job', 'error');
      }
    } catch (err) {
      showAlert('Failed to delete job', 'error');
    }
  };

  // ---- View Applications ----
  const handleShowApplications = (job) => {
    setSelectedJobForApps(job);
    const apps = candidates.filter(app => {
      if (!app.jobId) return false;
      if (typeof app.jobId === 'object') return app.jobId._id === job._id;
      return app.jobId === job._id;
    });
    setJobApplications(apps);
    setShowApplications(true);
  };

  // ---- Filter Jobs ----
  const filteredJobs = jobs.filter(job =>
    job.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.jobRole?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.location?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    job.title?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section className="activejobs-wrapper">
      <AlertComponent />

      {/* Header */}
      <div className='activejobs-header'>
        <div>
          <h2 className="secondglobal-heading">Active Job Listings</h2>
        </div>
        <div className="activejobs-controls">
          <div className="activejobs-search">
            <input
              type="text"
              placeholder="Search jobs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span className="search-icon">🔍</span>
          </div>
          <button
            className='activejobs-add-btn'
            onClick={() => setShowForm(true)}
          >
            + Add New Job
          </button>
        </div>
      </div>

      {/* Loading / Empty / List */}
      {loading ? (
        <div className="activejobs-loading">
          <div className="loading-spinner"></div>
          <p>Loading jobs...</p>
        </div>
      ) : filteredJobs.length === 0 ? (
        <div className="activejobs-empty">
          <p>No jobs found</p>
          {searchTerm && (
            <button className="clear-search" onClick={() => setSearchTerm('')}>
              Clear search
            </button>
          )}
        </div>
      ) : (
        <div className="activejobs-list">
          {filteredJobs.map((job, index) => (
            <div
              className="activejobs-item"
              key={job._id}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Logo */}
              <div className="job-logo">
                <img
                  src={job.companyLogoUrl || 'https://via.placeholder.com/50'}
                  alt={`${job.company} Logo`}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/50';
                  }}
                />
              </div>

              {/* Content */}
              <div className="job-content">
                <div className="job-header">
                  <div>
                    <h3 className="job-title">{job.title}</h3>
                    <p className="job-company">{job.company}</p>
                  </div>
                  <span className={`job-type ${job.jobType?.toLowerCase()}`}>
                    {job.jobType?.toUpperCase()}
                  </span>
                </div>

                <div className="job-details">
                  <div className="job-detail">
                    <span className="detail-icon">📍</span>
                    <span>{job.location}</span>
                  </div>
                  <div className="job-detail">
                    <span className="detail-icon">💼</span>
                    <span>{job.jobRole || 'N/A'}</span>
                  </div>
                  <div className="job-detail">
                    <span className="detail-icon">💰</span>
                    <span>
                      {job.salary?.value
                        ? `₹${(job.salary.value / 100000).toFixed(2)} LPA`
                        : 'N/A'}
                    </span>
                  </div>
                  <div className="job-detail">
                    <span className="detail-icon">🕒</span>
                    <span>{job.jobMode || 'N/A'}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="job-actions">
                <button
                  className="job-btn job-btn--edit"
                  onClick={() => handleEdit(job)}
                >
                  Edit
                </button>
                <button
                  className="job-btn job-btn--delete"
                  onClick={() => handleDelete(job._id)}
                >
                  Delete
                </button>
                <button
                  className="job-btn job-btn--apps"
                  onClick={() => handleShowApplications(job)}
                >
                  Applications
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Form */}
      {showForm && (
        <JobForm
          existingJob={selectedJob}
          onClose={() => {
            setShowForm(false);
            setSelectedJob(null);
          }}
          onSuccess={refetch}
        />
      )}

      {/* Applications Modal */}
      {showApplications && (
        <div
          className="candidates-modal-overlay"
          onClick={() => setShowApplications(false)}
        >
          <div
            className="candidates-modal"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="modal-close-btn"
              onClick={() => setShowApplications(false)}
            >
              &times;
            </button>

            <h3 className="candidates-modal-title">
              Applications for {selectedJobForApps?.title} at {selectedJobForApps?.company}
            </h3>

            {jobApplications.length === 0 ? (
              <div className="candidates-empty">No applications for this job.</div>
            ) : (
              <ul className="candidates-list">
                {jobApplications.map((app, idx) => (
                  <li
                    key={app._id}
                    className="candidates-item"
                    style={{ animationDelay: `${idx * 0.1}s` }}
                  >
                    <div className="candidate-avatar">
                      {app.name?.charAt(0)?.toUpperCase()}
                    </div>
                    <div className="candidates-summary">
                      <h3 className="candidates-name">{app.name}</h3>
                      <p><span className="label">Email:</span> {app.email}</p>
                      <p><span className="label">Mobile:</span> {app.mobile}</p>
                      <p><span className="label">Current Location:</span> {app.currentLocation || 'N/A'}</p>
                      <p><span className="label">Available for Joining:</span> {app.availableForJoining ? 'Yes' : 'No'}</p>
                      <p><span className="label">Applied On:</span> {new Date(app.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="candidates-actions">
                      {app.resumeLink && (
                        <a href={app.resumeLink} target="_blank" rel="noreferrer" className="details-candidate-btn">
                          View Resume
                        </a>
                      )}
                      {app.adharLink && (
                        <a href={app.adharLink} target="_blank" rel="noreferrer" className="details-candidate-btn">
                          View Adhar
                        </a>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default ActiveJobs;