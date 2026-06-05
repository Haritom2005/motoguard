import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API_BASE_URL from "../config/api";

export default function Register({ onToggle, onAuthSuccess, isMechanic, onToggleMechanic }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    bikeModel: "",
    shopName: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
        role: isMechanic ? "mechanic" : "user",
      };

      if (isMechanic) {
        payload.shopName = form.shopName;
      } else {
        payload.bikeModel = form.bikeModel;
      }

      const response = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        if (onAuthSuccess) onAuthSuccess();
        navigate(isMechanic ? "/mechanic-dashboard" : "/dashboard");
      } else {
        alert(data.error || "Registration failed");
      }
    } catch (error) {
      console.error("Registration Error:", error);
      alert("Something went wrong. Is the server running?");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full animate-fade-in font-sans tracking-tight">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-black text-slate-900 mb-2">Sign up</h2>
        <p className="text-sm font-medium text-slate-500">
          {isMechanic ? "Partner with us as a mechanic." : "Create your account today."}
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="name"
          type="text"
          required
          value={form.name}
          onChange={handleChange}
          placeholder="Full Name"
          className="w-full bg-[#f8f9fa] border border-transparent px-5 py-4 rounded-[20px] text-sm font-medium text-slate-800 placeholder-slate-400 outline-none transition-all focus:bg-white focus:border-[#635bff] focus:ring-4 focus:ring-[#635bff]/10"
        />

        <input
          name="email"
          type="email"
          required
          value={form.email}
          onChange={handleChange}
          placeholder="Email Address"
          className="w-full bg-[#f8f9fa] border border-transparent px-5 py-4 rounded-[20px] text-sm font-medium text-slate-800 placeholder-slate-400 outline-none transition-all focus:bg-white focus:border-[#635bff] focus:ring-4 focus:ring-[#635bff]/10"
        />

        <input
          name="phone"
          type="tel"
          required
          value={form.phone}
          onChange={handleChange}
          placeholder="Phone Number"
          className="w-full bg-[#f8f9fa] border border-transparent px-5 py-4 rounded-[20px] text-sm font-medium text-slate-800 placeholder-slate-400 outline-none transition-all focus:bg-white focus:border-[#635bff] focus:ring-4 focus:ring-[#635bff]/10"
        />

        {isMechanic ? (
          <input
            name="shopName"
            type="text"
            required
            value={form.shopName}
            onChange={handleChange}
            placeholder="Shop Name"
            className="w-full bg-[#f8f9fa] border border-transparent px-5 py-4 rounded-[20px] text-sm font-medium text-slate-800 placeholder-slate-400 outline-none transition-all focus:bg-white focus:border-[#635bff] focus:ring-4 focus:ring-[#635bff]/10"
          />
        ) : (
          <input
            name="bikeModel"
            type="text"
            required
            value={form.bikeModel}
            onChange={handleChange}
            placeholder="Bike Model"
            className="w-full bg-[#f8f9fa] border border-transparent px-5 py-4 rounded-[20px] text-sm font-medium text-slate-800 placeholder-slate-400 outline-none transition-all focus:bg-white focus:border-[#635bff] focus:ring-4 focus:ring-[#635bff]/10"
          />
        )}

        <div className="relative pt-2">
          <input
            name="password"
            type="password"
            required
            value={form.password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full bg-[#f8f9fa] border border-transparent px-5 py-4 rounded-[20px] text-sm font-medium text-slate-800 placeholder-slate-400 outline-none transition-all focus:bg-white focus:border-[#635bff] focus:ring-4 focus:ring-[#635bff]/10"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full mt-4 bg-[#635bff] text-white font-bold text-sm tracking-wide rounded-[20px] py-4 shadow-lg shadow-[#635bff]/30 transition hover:bg-[#524ae3] active:scale-[0.98] disabled:opacity-60"
        >
          {loading ? "Creating Account..." : "Sign up"}
        </button>

        <div className="relative flex items-center py-1">
          <div className="flex-grow border-t border-slate-200"></div>
          <span className="flex-shrink-0 mx-4 text-xs font-semibold text-slate-300 uppercase">or</span>
          <div className="flex-grow border-t border-slate-200"></div>
        </div>

        <button
          type="button"
          onClick={onToggleMechanic}
          className="w-full bg-white border-2 border-slate-200 text-slate-700 font-bold text-sm tracking-wide rounded-[20px] py-3.5 transition hover:bg-slate-50 active:scale-[0.98]"
        >
          {isMechanic ? "Sign up as User" : "Sign up as Mechanic"}
        </button>
      </form>

      <p className="mt-8 text-center text-sm font-medium text-slate-500">
        Already have an account?{" "}
        <button type="button" onClick={onToggle} className="text-[#635bff] font-bold hover:underline">
          Sign in
        </button>
      </p>
    </div>
  );
}
