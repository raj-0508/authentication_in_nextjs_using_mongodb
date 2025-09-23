"use client";
import { useState } from "react";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "", dob: "", mobile: "" });
  const [image, setImage] = useState(null);
  const [msg, setMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    Object.keys(form).forEach((key) => data.append(key, form[key]));
    if (image) data.append("image", image);
    const res = await fetch("/api/auth/register", { method: "POST", body: data, credentials: "include" });
    const result = await res.json();
    setMsg(result.message);
    if (res.ok) {
      // Try auto-login using the same credentials, then navigate
      const loginRes = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email: form.email, password: form.password }),
      });
      if (loginRes.ok) {
        try {
          window.location.assign("/dashboard");
        } catch {
          window.location.href = "/dashboard";
        }
      }
    }
  };

  return (
    <div className="w-full max-w-md bg-white rounded-lg shadow p-6 mx-auto">
      <h1 className="text-2xl font-semibold mb-4 text-center">Register</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input className="w-full border rounded px-3 py-2" id="name" name="name" placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="w-full border rounded px-3 py-2" id="email" name="email" type="email" placeholder="Email" autoComplete="email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="w-full border rounded px-3 py-2" id="password" name="password" type="password" placeholder="Password" autoComplete="new-password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <input className="w-full border rounded px-3 py-2" id="dob" name="dob" type="date" onChange={(e) => setForm({ ...form, dob: e.target.value })} />
        <input className="w-full border rounded px-3 py-2" id="mobile" name="mobile" placeholder="Mobile" autoComplete="tel" onChange={(e) => setForm({ ...form, mobile: e.target.value })} />
        <input className="w-full" id="image" name="image" type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
        <button type="submit" className="w-full bg-indigo-600 text-white rounded py-2 hover:bg-indigo-700">Register</button>
      </form>
      {!!msg && <p className="mt-3 text-center text-sm text-gray-600">{msg}</p>}
    </div>
  );
}
