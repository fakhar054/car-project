"use client";
import React from "react";
import { useState } from "react";

export default function LoginForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
    alert("Check the console for your data!");
  };

  return (
    <div className="login h-full flex flex-col justify-center">
      <div className="centered_div text-center">
        <h1 className="font-bold text-3xl ">Welcome</h1>
        <p className="mt-3">Please login to your account</p>
      </div>
      <form className="flex flex-col gap-4 lg:mx-7" onSubmit={handleSubmit}>
        <div className="flex flex-col ">
          <label htmlFor="email">Email Address</label>
          <input
            type="text"
            placeholder="Email Address"
            name="email"
            id="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            placeholder="Password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            id="password"
          />
        </div>
        <div className="flex flex-col">
          <div className="flex items-center justify-between">
            <div className="flex items-center items-center gap-1.5 ">
              <input
                type="checkbox"
                name="rememberMe"
                id="remember"
                checked={formData.rememberMe}
                onChange={handleChange}
              />
              <label className="mb-0" htmlFor="remember">
                Remember Me
              </label>
            </div>
            <a href="#" id="forget">
              Forgot Password ?
            </a>
          </div>
        </div>
        <div>
          <button className="login_btn">Login</button>
        </div>
      </form>
    </div>
  );
}
