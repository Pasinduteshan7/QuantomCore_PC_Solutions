import React from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

const Login = () => {
  const navigate = useNavigate();

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="card">
          <div className="card-content">
            <div className="text-center">
              <h1 className="title">Welcome Back</h1>
              <p className="subtitle">Sign in to your Quantum Core account</p>
            </div>

            <form className="form">
              <div>
                <label htmlFor="email">Email Address</label>
                <input id="email" type="email" placeholder="john@example.com" />
              </div>

              <div>
                <label htmlFor="password">Password</label>
                <input id="password" type="password" placeholder="••••••••" />
              </div>

              <div className="flex-between">
                <label className="checkbox-label">
                  <input type="checkbox" />
                  <span>Remember me</span>
                </label>
                <a href="#" className="link">Forgot password?</a>
              </div>

              <button className="btn-primary">Sign In</button>
            </form>

            <div className="text-center switch-text">
              <p>
                Don't have an account?{" "}
                <button
                  type="button"
                  onClick={() => navigate("/Register")}
                  className="link"
                >
                  Sign up
                </button>
              </p>
            </div>

            <div className="divider">
              <span>Or continue with</span>
            </div>

            <div className="grid-2 mt-20">
              <button className="btn-outline">Google</button>
              <button className="btn-outline">Facebook</button>
            </div>
          </div>
        </div>

        <div className="text-center terms">
          <p>
            By creating an account, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
