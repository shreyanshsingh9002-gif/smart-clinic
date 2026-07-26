import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import OtpVerificationModal from "./OtpVerificationModal";
import { Mail, Lock, Activity, Shield } from "lucide-react";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, role: currentRole } = useAuth();
  
  const [selectedRole, setSelectedRole] = useState("doctor");
  const [email, setEmail] = useState("s.jenkins@smartclinic.io");
  const [password, setPassword] = useState("password123");
  const [showOtp, setShowOtp] = useState(false);

  const roles = [
    { id: "admin", label: "Admin" },
    { id: "doctor", label: "Doctor" },
    { id: "receptionist", label: "Receptionist" },
    { id: "patient", label: "Patient" },
  ];

  const handleRoleSelect = (roleId) => {
    setSelectedRole(roleId);
    if (roleId === "admin") setEmail("admin@smartclinic.io");
    if (roleId === "doctor") setEmail("s.jenkins@smartclinic.io");
    if (roleId === "receptionist") setEmail("m.vance@smartclinic.io");
    if (roleId === "patient") setEmail("eleanor.v@gmail.com");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowOtp(true);
  };

  const handleOtpSuccess = () => {
    login(selectedRole);
    setShowOtp(false);
    navigate(`/${selectedRole}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white dark:bg-slate-850 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl p-8 space-y-6">
        
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 bg-brand-600 rounded-2xl flex items-center justify-center text-white mx-auto shadow-lg shadow-brand-500/30">
            <Activity className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            SmartClinic Portal
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Select a demo role to test the SaaS dashboard
          </p>
        </div>

        {/* Quick Role Switcher */}
        <div className="grid grid-cols-4 gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
          {roles.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => handleRoleSelect(r.id)}
              className={`py-1.5 text-xs font-semibold rounded-lg capitalize transition-all ${
                selectedRole === r.id
                  ? "bg-white dark:bg-slate-700 text-brand-600 dark:text-white shadow-sm"
                  : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Email Address"
            type="email"
            icon={Mail}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            label="Password"
            type="password"
            icon={Lock}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 text-slate-600 dark:text-slate-400 cursor-pointer">
              <input type="checkbox" className="rounded border-slate-300 text-brand-600 focus:ring-brand-500" defaultChecked />
              Remember me
            </label>
            <a href="#" className="text-brand-600 hover:underline font-medium">Forgot password?</a>
          </div>

          <Button type="submit" className="w-full" size="lg">
            Sign In as {selectedRole.toUpperCase()}
          </Button>
        </form>

        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 text-center text-xs text-slate-500">
          Demo System 
        </div>
      </div>

      {/* OTP Modal */}
      <OtpVerificationModal
        isOpen={showOtp}
        onClose={() => setShowOtp(false)}
        onVerify={handleOtpSuccess}
      />
    </div>
  );
}