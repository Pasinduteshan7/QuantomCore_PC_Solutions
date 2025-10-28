import React from "react";
import "./register.css";

const Register = () => {
  return (
    <div className="login-page">
      <div className="login-container">
        <div className="card">
          <div className="card-content">
            <div className="text-center">
              <h1 className="title">Create Account</h1>
              <p className="subtitle">Join Quantum Core for exclusive deals</p>
            </div>

            <form className="form">
              <div className="grid-2">
                <div>
                  <label htmlFor="firstName">First Name</label>
                  <input id="firstName" placeholder="John" />
                </div>
                <div>
                  <label htmlFor="lastName">Last Name</label>
                  <input id="lastName" placeholder="Doe" />
                </div>
              </div>

              <div>
                <label htmlFor="email">Email Address</label>
                <input id="email" type="email" placeholder="john@example.com" />
              </div>

              <div>
                <label htmlFor="phone">Phone Number</label>
                <input id="phone" placeholder="+94 XXX XXX XXX" />
              </div>

              <div>
                <label htmlFor="password">Password</label>
                <input id="password" type="password" placeholder="••••••••" />
              </div>

              <div>
                <label htmlFor="confirmPassword">Confirm Password</label>
                <input id="confirmPassword" type="password" placeholder="••••••••" />
              </div>

              <button className="btn-primary">Create Account</button>
            </form>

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

export default Register;
