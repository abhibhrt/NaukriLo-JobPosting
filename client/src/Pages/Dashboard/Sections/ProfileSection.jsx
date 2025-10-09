import { useState, useEffect } from 'react';
import { updateUserProfile } from '../../../utils/api';
import "./Section.css";

const Profile = ({ user }) => {
  const [form, setForm] = useState({
    name: '',
    number: '',
    address: {
      street: '',
      city: '',
      pincode: '',
      state: ''
    },
    skills: [],
    education: [{
      university: '',
      course: '',
      department: '',
      yop: ''
    }],
    experience: [{
      company: '',
      role: '',
      salary: '',
      noticePeriod: '',
      experience: ''
    }],
    resumeUrl: ''
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || '',
        number: user.number || '',
        address: user.address || {
          street: '',
          city: '',
          pincode: '',
          state: ''
        },
        skills: user.skills || [],
        education: user.education?.length > 0 ? user.education : [{
          university: '',
          course: '',
          department: '',
          yop: ''
        }],
        experience: user.experience?.length > 0 ? user.experience : [{
          company: '',
          role: '',
          salary: '',
          noticePeriod: '',
          experience: ''
        }],
        resumeUrl: user.resumeUrl || ''
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      address: {
        ...prev.address,
        [name]: value
      }
    }));
  };

  const handleEducationChange = (index, field, value) => {
    const updatedEducation = [...form.education];
    updatedEducation[index][field] = value;
    setForm(prev => ({
      ...prev,
      education: updatedEducation
    }));
  };

  const handleExperienceChange = (index, field, value) => {
    const updatedExperience = [...form.experience];
    updatedExperience[index][field] = value;
    setForm(prev => ({
      ...prev,
      experience: updatedExperience
    }));
  };

  const addEducation = () => {
    setForm(prev => ({
      ...prev,
      education: [
        ...prev.education,
        { university: '', course: '', department: '', yop: '' }
      ]
    }));
  };

  const addExperience = () => {
    setForm(prev => ({
      ...prev,
      experience: [
        ...prev.experience,
        { company: '', role: '', salary: '', noticePeriod: '', experience: '' }
      ]
    }));
  };

  const removeEducation = (index) => {
    if (form.education.length > 1) {
      setForm(prev => ({
        ...prev,
        education: prev.education.filter((_, i) => i !== index)
      }));
    }
  };

  const removeExperience = (index) => {
    if (form.experience.length > 1) {
      setForm(prev => ({
        ...prev,
        experience: prev.experience.filter((_, i) => i !== index)
      }));
    }
  };

  const handleSkillsChange = (e) => {
    const skillsArray = e.target.value.split(',').map(skill => skill.trim()).filter(skill => skill);
    setForm(prev => ({
      ...prev,
      skills: skillsArray
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    try {
      const token = localStorage.getItem('token');
      const result = await updateUserProfile(form, token);
      
      if (result.user) {
        setMessage('Profile updated successfully!');
        // Refresh the page to get updated data
        setTimeout(() => window.location.reload(), 1500);
      } else {
        setError(result.message || 'Failed to update profile');
      }
    } catch (err) {
      setError('Something went wrong!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-section">
      <div className="profile-header">
        <h2>Your Profile</h2>
      </div>

      {message && <div className="profile-message">{message}</div>}
      {error && <div className="profile-error">{error}</div>}

      <form className="profile-form" onSubmit={handleSubmit}>
        {/* Basic Information */}
        <div className="form-section">
          <h3>Basic Information</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <label>Mobile Number</label>
              <input
                type="text"
                name="number"
                value={form.number}
                onChange={handleChange}
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <label>Resume URL</label>
              <input
                type="url"
                name="resumeUrl"
                value={form.resumeUrl}
                onChange={handleChange}
                className="form-input"
                placeholder="https://example.com/your-resume.pdf"
              />
            </div>
            <div className="form-group full-width">
              <label>Skills (comma separated)</label>
              <input
                type="text"
                value={form.skills.join(', ')}
                onChange={handleSkillsChange}
                className="form-input"
                placeholder="JavaScript, React, Node.js, MongoDB"
              />
            </div>
          </div>
        </div>

        {/* Address */}
        <div className="form-section">
          <h3>Address</h3>
          <div className="form-grid">
            <div className="form-group full-width">
              <label>Street Address</label>
              <input
                type="text"
                name="street"
                value={form.address.street}
                onChange={handleAddressChange}
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label>City</label>
              <input
                type="text"
                name="city"
                value={form.address.city}
                onChange={handleAddressChange}
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label>Pincode</label>
              <input
                type="text"
                name="pincode"
                value={form.address.pincode}
                onChange={handleAddressChange}
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label>State</label>
              <input
                type="text"
                name="state"
                value={form.address.state}
                onChange={handleAddressChange}
                className="form-input"
              />
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="form-section">
          <div className="section-header">
            <h3>Education</h3>
            <button type="button" className="add-btn" onClick={addEducation}>
              + Add Education
            </button>
          </div>
          {form.education.map((edu, index) => (
            <div key={index} className="education-item">
              <div className="item-header">
                <h4>Education #{index + 1}</h4>
                {form.education.length > 1 && (
                  <button 
                    type="button" 
                    className="remove-btn"
                    onClick={() => removeEducation(index)}
                  >
                    Remove
                  </button>
                )}
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label>University</label>
                  <input
                    type="text"
                    value={edu.university}
                    onChange={(e) => handleEducationChange(index, 'university', e.target.value)}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label>Course</label>
                  <input
                    type="text"
                    value={edu.course}
                    onChange={(e) => handleEducationChange(index, 'course', e.target.value)}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label>Department</label>
                  <input
                    type="text"
                    value={edu.department}
                    onChange={(e) => handleEducationChange(index, 'department', e.target.value)}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label>Year of Passing</label>
                  <input
                    type="number"
                    value={edu.yop}
                    onChange={(e) => handleEducationChange(index, 'yop', e.target.value)}
                    className="form-input"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Experience */}
        <div className="form-section">
          <div className="section-header">
            <h3>Experience</h3>
            <button type="button" className="add-btn" onClick={addExperience}>
              + Add Experience
            </button>
          </div>
          {form.experience.map((exp, index) => (
            <div key={index} className="experience-item">
              <div className="item-header">
                <h4>Experience #{index + 1}</h4>
                {form.experience.length > 1 && (
                  <button 
                    type="button" 
                    className="remove-btn"
                    onClick={() => removeExperience(index)}
                  >
                    Remove
                  </button>
                )}
              </div>
              <div className="form-grid">
                <div className="form-group">
                  <label>Company</label>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => handleExperienceChange(index, 'company', e.target.value)}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label>Role</label>
                  <input
                    type="text"
                    value={exp.role}
                    onChange={(e) => handleExperienceChange(index, 'role', e.target.value)}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label>Salary</label>
                  <input
                    type="number"
                    value={exp.salary}
                    onChange={(e) => handleExperienceChange(index, 'salary', e.target.value)}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label>Notice Period (days)</label>
                  <input
                    type="number"
                    value={exp.noticePeriod}
                    onChange={(e) => handleExperienceChange(index, 'noticePeriod', e.target.value)}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label>Experience (years)</label>
                  <input
                    type="number"
                    value={exp.experience}
                    onChange={(e) => handleExperienceChange(index, 'experience', e.target.value)}
                    className="form-input"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? 'Updating...' : 'Update Profile'}
        </button>
      </form>
    </div>
  );
};

export default Profile;