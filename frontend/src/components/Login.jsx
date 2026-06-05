import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../config/api";

export default function Login({ onToggle, onAuthSuccess, isMechanic, onToggleMechanic }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: form.email,
          password: form.password,
          role: isMechanic ? "mechanic" : "user",
        }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        if (onAuthSuccess) onAuthSuccess();
        navigate(isMechanic ? "/mechanic-dashboard" : "/dashboard");
      } else {
        alert(data.error || "Login failed");
      }
    } catch (error) {
      console.error("Login Error:", error);
      alert("Something went wrong. Is the server running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full animate-fade-in font-sans tracking-tight">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-black text-slate-900 mb-2">Sign in</h2>
        <p className="text-sm font-medium text-slate-500">
          {isMechanic ? "Access your mechanic dashboard." : "Manage your road assistance."}
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <input
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="User Name / Email"
            className="w-full bg-[#f8f9fa] border border-transparent px-5 py-4 rounded-[20px] text-sm font-medium text-slate-800 placeholder-slate-400 outline-none transition-all focus:bg-white focus:border-[#635bff] focus:ring-4 focus:ring-[#635bff]/10"
          />
        </div>

        <div className="relative">
          <input
            name="password"
            type="password"
            required
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full bg-[#f8f9fa] border border-transparent px-5 py-4 rounded-[20px] text-sm font-medium text-slate-800 placeholder-slate-400 outline-none transition-all focus:bg-white focus:border-[#635bff] focus:ring-4 focus:ring-[#635bff]/10"
          />
          <button type="button" className="absolute right-5 top-1/2 -translate-y-1/2 text-xs font-bold text-slate-400 hover:text-[#635bff]">
            SHOW
          </button>
        </div>

        <div className="flex items-center justify-between pt-1 pb-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <div className="w-4 h-4 rounded-[4px] border border-slate-300 flex items-center justify-center bg-white text-[#635bff]">
              {/* Fake checked state for pure visual matching */}
              <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
            </div>
            <span className="text-xs font-medium text-slate-500">Remember me</span>
          </label>
          <a href="#" className="text-xs font-medium text-[#635bff] hover:underline">
            Forgot Password?
          </a>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#635bff] text-white font-bold text-sm tracking-wide rounded-[20px] py-4 shadow-lg shadow-[#635bff]/30 transition hover:bg-[#524ae3] active:scale-[0.98] disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign in"}
        </button>

        <div className="relative flex items-center py-2">
          <div className="flex-grow border-t border-slate-200"></div>
          <span className="flex-shrink-0 mx-4 text-xs font-semibold text-slate-300 uppercase">or</span>
          <div className="flex-grow border-t border-slate-200"></div>
        </div>

        <button
          type="button"
          onClick={onToggleMechanic}
          className="w-full bg-white border-2 border-slate-200 text-slate-700 font-bold text-sm tracking-wide rounded-[20px] py-3.5 transition hover:bg-slate-50 active:scale-[0.98]"
        >
          {isMechanic ? "Sign in as User" : "Sign in as Mechanic"}
        </button>
      </form>

      <p className="mt-8 text-center text-sm font-medium text-slate-500">
        Don't have an account?{" "}
        <button type="button" onClick={onToggle} className="text-[#635bff] font-bold hover:underline">
          Sign up
        </button>
      </p>
    </div>
  );
}
