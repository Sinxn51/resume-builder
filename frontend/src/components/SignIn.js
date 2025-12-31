import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function SignIn() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await axios.post("/api/auth/signin", form);
      navigate("/");
    } catch (err) {
      const msg = err?.response?.data?.error || err?.message || "Failed to sign in";
      setError(msg);
    }
  };

  return (
    <div className="max-w-md mx-auto card">
      <h2 className="mb-4">Sign In</h2>
      {error && <div className="bg-red-100 text-red-700 p-2 mb-2 rounded">{error}</div>}
      <form onSubmit={onSubmit} className="space-y-3">
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={onChange} className="input" required />
        <input name="password" type="password" placeholder="Password" value={form.password} onChange={onChange} className="input" required />
        <button type="submit" className="btn w-full">Sign In</button>
      </form>
      <p className="mt-3 text-sm">Don't have an account? <Link to="/signup" className="link">Sign Up</Link></p>
    </div>
  );
}

export default SignIn;
