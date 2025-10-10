import { useEffect, useState } from "react";
import Signin from "./SignIn";
import Signup from "./SignUp";
import UserDashboard from "../Dashboard/UserDashboard";
import "./Auth.css";

const UserAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsAuthenticated(!!token);
  }, []);

  if (isAuthenticated) {
    return <UserDashboard />;
  }

  return (
    <div className="auth-page page-section">
      {!showSignup ? (
        <Signin switchToSignup={() => setShowSignup(true)} />
      ) : (
        <Signup switchToSignin={() => setShowSignup(false)} />
      )}
    </div>
  );
};

export default UserAuth;