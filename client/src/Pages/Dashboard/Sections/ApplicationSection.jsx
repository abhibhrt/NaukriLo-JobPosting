import "./Section.css";

const Applications = ({ applications }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'accepted': return 'status-accepted';
      case 'rejected': return 'status-rejected';
      default: return 'status-pending';
    }
  };

  return (
    <div className="applications-section">
      <div className="applications-header">
        <h2>Your Job Applications</h2>
        <p>Track all your job applications in one place</p>
      </div>

      {applications.length === 0 ? (
        <div className="no-applications">
          <h3>No applications yet</h3>
          <p>You haven't applied to any jobs yet. Start applying to see your applications here!</p>
        </div>
      ) : (
        <div className="applications-list">
          {applications.map(application => (
            <div key={application._id} className={`application-card ${getStatusColor(application.status)}`}>
              <div className="application-header">
                <h3 className="job-title">{application.jobId?.title || 'Unknown Job'}</h3>
                <span className={`status-badge ${getStatusColor(application.status)}`}>
                  {application.status}
                </span>
              </div>
              
              <div className="application-details">
                <div className="detail-item">
                  <strong>Company:</strong> {application.jobId?.company || 'Unknown Company'}
                </div>
                <div className="detail-item">
                  <strong>Location:</strong> {application.jobId?.location || 'Not specified'}
                </div>
                <div className="detail-item">
                  <strong>Salary:</strong> {application.jobId?.salary ? `₹${application.jobId.salary}` : 'Not specified'}
                </div>
                <div className="detail-item">
                  <strong>Applied on:</strong> {new Date(application.createdAt).toLocaleDateString()}
                </div>
                {application.updatedAt !== application.createdAt && (
                  <div className="detail-item">
                    <strong>Last updated:</strong> {new Date(application.updatedAt).toLocaleDateString()}
                  </div>
                )}
              </div>

              {application.feedback && (
                <div className="application-feedback">
                  <strong>Feedback:</strong> {application.feedback}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Applications;