import { useState, useEffect } from 'react';
import { useGlobalData } from '../../GlobalDataContext';
import './jobList.css';
import ApplyForm from '../../components/Forms/ApplyForm';
import JobPopup from '../../components/JobPopup/JobPopup';
import { Helmet } from "react-helmet";

// ✅ Import React Icons
import { FiBriefcase, FiMapPin, FiMonitor, FiDollarSign, FiUser, FiLayers } from "react-icons/fi";
import { FaBuilding } from "react-icons/fa";

const JobList = () => {
  const { jobs, loading, error } = useGlobalData();
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [selectedJobForDetails, setSelectedJobForDetails] = useState(null);

  // Debounced search filter
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (!Array.isArray(jobs)) {
        setFilteredJobs([]);
        return;
      }

      const query = searchQuery.toLowerCase().trim();
      if (query === '') {
        setFilteredJobs(jobs);
        return;
      }

      const filtered = jobs.filter((job) =>
        job.company?.toLowerCase().includes(query) ||
        job.title?.toLowerCase().includes(query) ||
        job.jobRole?.toLowerCase().includes(query) ||
        job.location?.toLowerCase().includes(query) ||
        job.jobMode?.toLowerCase().includes(query) ||
        job.jobType?.toLowerCase().includes(query) ||
        job.description?.toLowerCase().includes(query)
      );

      setFilteredJobs(filtered);
    }, 300);

    return () => clearTimeout(timeout);
  }, [searchQuery, jobs]);

  useEffect(() => {
    if (Array.isArray(jobs)) setFilteredJobs(jobs);
  }, [jobs]);

  const handleApplyClick = (jobId) => {
    setSelectedJobId(jobId);
    setShowApplyModal(true);
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <section id="joblist-section" className="page-section">
      <Helmet>
        <title>Find Jobs | HR Zone</title>
        <meta
          name="description"
          content="Browse thousands of job openings in various industries across India. Get hired with HR Zone!"
        />
        <meta
          name="keywords"
          content="jobs, job portal, job openings, apply jobs, HR Zone"
        />
      </Helmet>

      <h2 className="global-heading">Latest Job Openings</h2>

      {/* Search bar */}
      <div className="job-search-bar">
        <input
          type="text"
          placeholder="Search by title, company, or location..."
          value={searchQuery}
          onChange={handleSearch}
        />
      </div>

      {/* Job Cards */}
      <div className="jobcards-container">
        {loading ? (
          <p className="status-message">Loading jobs...</p>
        ) : error ? (
          <p className="status-message error">Failed to load jobs. Please try again later.</p>
        ) : filteredJobs.length === 0 ? (
          <p className="no-jobs">No matching jobs found.</p>
        ) : (
          filteredJobs.map((job) => (
            <div className="jobcard" key={job._id}>
              {/* Header */}
              <div className="jobcard-header">
                <img
                  src={job.companyLogoUrl || 'https://via.placeholder.com/50'}
                  alt={`${job.company} Logo`}
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/50';
                  }}
                />
                <div>
                  <h3>{job.company}</h3>
                  <span className="job-type-tag">{job.jobType?.toUpperCase()}</span>
                </div>
              </div>

              {/* Body with icons */}
              <div className="jobcard-body">
                <p><FiBriefcase className="icon" /> {job.title}</p>
                <p><FiLayers className="icon" /> {job.jobRole || 'N/A'}</p>
                <p><FiMapPin className="icon" /> {job.location}</p>
                <p><FiMonitor className="icon" /> {job.jobMode || 'N/A'}</p>
                <p><FiDollarSign className="icon" /> 
                  {job.salary?.value ? ` ₹${(job.salary.value / 100000).toFixed(2)} LPA` : ' N/A'}
                </p>
                <p><FiUser className="icon" /> {job.minExperience || 0}+ years experience</p>
                {job.skills?.length > 0 && (
                  <p className="skills-line">
                    <FaBuilding className="icon" /> {job.skills.join(', ')}
                  </p>
                )}
              </div>

              {/* Actions */}
              <div className="jobcard-actions">
                <button
                  className="btn apply-btn"
                  onClick={() => handleApplyClick(job._id)}
                >
                  Apply
                </button>
                <button
                  className="btn details-btn"
                  onClick={() => setSelectedJobForDetails(job)}
                >
                  Details
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Apply Form */}
      {showApplyModal && (
        <ApplyForm
          jobId={selectedJobId}
          onClose={() => setShowApplyModal(false)}
        />
      )}

      {/* Job Details Popup */}
      {selectedJobForDetails && (
        <JobPopup
          job={selectedJobForDetails}
          onClose={() => setSelectedJobForDetails(null)}
        />
      )}
    </section>
  );
};

export default JobList;