import { useState } from "react";
import { signupUser } from "../../utils/api";

const Signup = ({ switchToSignin }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    number: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await signupUser(form);
      if (res.token) {
        localStorage.setItem("token", res.token);
        window.location.reload();
      } else {
        setError(res.message || "Signup failed");
      }
    } catch (err) {
      setError("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-popup">
      <div className="auth-header">
        <h2 className="auth-title">Create Account</h2>
        <p className="auth-subtitle">Join us today!</p>
      </div>
      
      {error && <div className="auth-error">{error}</div>}
      
      <form className="auth-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          className="auth-input"
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          className="auth-input"
          required
        />
        <input
          type="text"
          name="number"
          placeholder="Mobile Number"
          value={form.number}
          onChange={handleChange}
          className="auth-input"
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="auth-input"
          required
        />
        <button 
          type="submit" 
          className="auth-button auth-button-accent"
          disabled={loading}
        >
          {loading ? "Creating Account..." : "Sign Up"}
        </button>
      </form>
      
      <div className="auth-footer">
        <p>
          Already have an account?{" "}
          <button className="auth-link" onClick={switchToSignin}>
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
};

export default Signup;