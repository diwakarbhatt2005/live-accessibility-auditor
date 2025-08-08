import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find((u) => u.email === form.email)) {
      return alert("User already exists.");
    }

    users.push(form);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Registered successfully!");
    navigate("/login");
  };

  return (
    <div className="auth-container">
      <h2 className="text-center text-glow">📝 Register</h2>
      <form onSubmit={handleSubmit} className="auth-form">
        <input type="text" name="username" placeholder="Username" onChange={handleChange} required />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <button className="btn btn-success w-100">Register</button>
        <p className="mt-3 text-center">
          Already registered? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}
