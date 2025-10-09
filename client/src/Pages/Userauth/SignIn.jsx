import { useState } from "react";
import { signinUser } from "../../utils/api";

const Signin = ({ switchToSignup }) => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await signinUser(form);
      if (res.token) {
        localStorage.setItem("token", res.token);
        window.location.reload();
      } else {
        setError(res.message || "Login failed");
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
        <h2 className="auth-title">Welcome Back</h2>
        <p className="auth-subtitle">Sign in to your account</p>
      </div>
      
      {error && <div className="auth-error">{error}</div>}
      
      <form className="auth-form" onSubmit={handleSubmit}>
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
          className="auth-button"
          disabled={loading}
        >
          {loading ? "Signing In..." : "Sign In"}
        </button>
      </form>
      
      <div className="auth-footer">
        <p>
          Don't have an account?{" "}
          <button className="auth-link" onClick={switchToSignup}>
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
};

export default Signin;