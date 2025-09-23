"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [msg, setMsg] = useState("");
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
      credentials: "include",
    });
    const result = await res.json();
    setMsg(result.message);
    if (res.ok) {
      try {
        router.replace("/dashboard");
        // Fallback in case client-side routing is blocked by caching on Vercel
        setTimeout(() => {
          if (window.location.pathname !== "/dashboard") {
            window.location.assign("/dashboard");
          }
        }, 50);
      } catch {
        window.location.assign("/dashboard");
      }
    }
  };

  return (
    <div className="w-full max-w-md bg-white rounded-lg shadow p-6 mx-auto">
      <h1 className="text-2xl font-semibold mb-4 text-center">Login</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="w-full border rounded px-3 py-2"
          id="email"
          name="email"
          type="email"
          placeholder="Email"
          autoComplete="email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          className="w-full border rounded px-3 py-2"
          id="password"
          name="password"
          type="password"
          placeholder="Password"
          autoComplete="current-password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button type="submit" className="w-full bg-indigo-600 text-white rounded py-2 hover:bg-indigo-700">Login</button>
      </form>
      {!!msg && <p className="mt-3 text-center text-sm text-gray-600">{msg}</p>}
    </div>
  );
}
