import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function SignUp() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await axios.post("/api/auth/signup", form);
      navigate("/signin");
    } catch (err) {
      const msg = err?.response?.data?.error || err?.message || "Failed to sign up";
      setError(msg);
    }
  };

  return (
    <div className="max-w-md mx-auto card">
      <h2 className="mb-4">Sign Up</h2>
      {error && <div className="bg-red-100 text-red-700 p-2 mb-2 rounded">{error}</div>}
      <form onSubmit={onSubmit} className="space-y-3">
        <input name="name" type="text" placeholder="Name" value={form.name} onChange={onChange} className="input" required />
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={onChange} className="input" required />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={onChange} className="input" required />
        <button type="submit" className="btn w-full">Create Account</button>
      </form>
      <p className="mt-3 text-sm">Already have an account? <Link to="/signin" className="link">Sign In</Link></p>
    </div>
  );
}

export default SignUp;
