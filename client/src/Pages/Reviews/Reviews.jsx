import React, { useState, useEffect } from 'react';
import { useAlert } from '../../components/Alert/Alert';
import './reviews.css';

const Reviews = ({ user }) => {
  // "user" prop me logged in user info aayegi (id, name, email, etc.)
  const { showAlert, AlertComponent } = useAlert();
  const [form, setForm] = useState({ rating: 0, comment: '' });
  const [hoverRating, setHoverRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [editing, setEditing] = useState(null);
  // 🔹 Fetch all reviews
  const fetchReviews = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_API_URL}/reviews`);
      const data = await res.json();
      if (res.ok) setReviews(data.data);
      else showAlert(data.message || 'Failed to fetch reviews', 'error');
    } catch (err) {
      console.error('Fetch error:', err);
      showAlert('Unable to fetch reviews', 'error');
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  // 🔹 Handle input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔹 Handle star click
  const handleRatingClick = (rating) => {
    setForm({ ...form, rating });
  };

  // 🔹 Handle submit (create or update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) return showAlert('Please log in to post a review', 'warning');
    setLoading(true);

    try {
      const method = editing ? 'PUT' : 'POST';
      const url = editing ? `/api/reviews/${editing}` : '/api/reviews';
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${localStorage.getItem('token')}`, // assuming token stored in localStorage
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      setLoading(false);

      if (res.ok) {
        showAlert(editing ? 'Review updated!' : 'Review submitted!', 'success');
        setForm({ rating: 0, comment: '' });
        setEditing(null);
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 2000);
        fetchReviews();
      } else {
        showAlert(data.message || 'Failed to save review', 'error');
      }
    } catch (err) {
      console.error('Submission error:', err);
      setLoading(false);
      showAlert('Something went wrong while submitting review', 'error');
    }
  };

  // 🔹 Handle delete
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;
    try {
      const res = await fetch(`/api/reviews/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
      });
      const data = await res.json();
      if (res.ok) {
        showAlert('Review deleted successfully', 'success');
        fetchReviews();
      } else {
        showAlert(data.message || 'Failed to delete review', 'error');
      }
    } catch (err) {
      console.error('Delete error:', err);
      showAlert('Something went wrong while deleting review', 'error');
    }
  };

  // 🔹 Average rating
  const averageRating = reviews.length
    ? (reviews.reduce((acc, cur) => acc + cur.rating, 0) / reviews.length).toFixed(1)
    : 0;

  // 🔹 User’s own review (if already submitted)
  const userReview = user ? reviews.find((r) => r.userId?._id === user._id) : null;

  return (
    <section id="review-section" className="page-section">
      <h2 className="global-heading">What Our Users Say</h2>
      <AlertComponent />

      <div className="review-container">
        {/* Only show form if user is logged in */}
        {user ? (
          <form className="review-form" onSubmit={handleSubmit}>
            <h3>{editing ? 'Edit Your Review' : userReview ? 'Update Your Review' : 'Share Your Experience'}</h3>

            <div className="form-group">
              <div className="star-rating">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className={`star ${star <= (hoverRating || form.rating) ? 'active' : ''}`}
                    onClick={() => handleRatingClick(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                  >
                    ★
                  </span>
                ))}
                <span className="rating-text">
                  {form.rating} Star{form.rating > 1 ? 's' : ''}
                </span>
              </div>
            </div>

            <div className="form-group">
              <textarea
                name="comment"
                value={form.comment}
                onChange={handleChange}
                placeholder="Write your review..."
                required
              />
            </div>

            <button type="submit" disabled={loading} className="submit-btn">
              {loading ? (
                <span className="spinner"></span>
              ) : submitted ? (
                'Thank You!'
              ) : editing ? (
                'Update Review'
              ) : userReview ? (
                'Update My Review'
              ) : (
                'Submit Review'
              )}
            </button>
          </form>
        ) : (
          <p className="login-prompt">Please log in to write a review.</p>
        )}

        {/* 🔹 Display reviews */}
        <div className="review-content">
          <div className="overall-rating">
            <div className="avg-number">{averageRating}</div>
            <div className="stars">
              {'★'.repeat(Math.round(averageRating))}
              {'☆'.repeat(5 - Math.round(averageRating))}
            </div>
            <p className="review-count">
              {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
            </p>
          </div>

          <div className="review-list">
            {reviews.length > 0 ? (
              reviews.map((review, idx) => (
                <div key={idx} className="review-card" style={{ animationDelay: `${idx * 0.1}s` }}>
                  <div className="review-header">
                    <div className="reviewer-info">
                      <div className="reviewer-avatar">
                        {review.userId?.name?.charAt(0).toUpperCase() || '?'}
                      </div>
                      <strong>{review.userId?.name || 'Unknown'}</strong>
                    </div>
                    <div className="stars">
                      {'★'.repeat(review.rating)}
                      {'☆'.repeat(5 - review.rating)}
                    </div>
                  </div>

                  <p className="review-text">"{review.comment}"</p>
                  <span className="review-date">
                    {new Date(review.createdAt || new Date()).toLocaleDateString()}
                  </span>

                  {/* 🔒 Show Edit/Delete only if this review belongs to logged-in user */}
                  {user && review.userId?._id === user._id && (
                    <div className="review-actions">
                      <button
                        type="button"
                        className="edit-btn"
                        onClick={() => {
                          setEditing(review._id);
                          setForm({ rating: review.rating, comment: review.comment });
                        }}
                      >
                        ✏️ Edit
                      </button>
                      <button
                        type="button"
                        className="delete-btn"
                        onClick={() => handleDelete(review._id)}
                      >
                        🗑️ Delete
                      </button>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <div className="no-reviews">
                <p>No reviews yet. Be the first to share your experience!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reviews;