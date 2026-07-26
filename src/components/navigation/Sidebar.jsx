import React from "react";
import { Link, useLocation } from "react-router-dom"; // Note: Adjust if using standard react-router-dom
import { Link as RouterLink } from "react-router-dom";
import { 
  LayoutDashboard, 
  Users, 
  UserCheck, 
  Calendar, 
  FileText, 
  Settings, 
  LogOut,
  Activity
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function Sidebar() {
  const location = useLocation();
  const { user, logout } = useAuth();

  const getNavItems = () => {
    switch (user?.role) {
      case "admin":
        return [
          { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
          { name: "Doctors", path: "/admin/doctors", icon: Users },
          { name: "Reports", path: "/admin/reports", icon: FileText },
        ];
      case "doctor":
        return [
          { name: "Queue & OPD", path: "/doctor", icon: UserCheck },
          { name: "Prescriptions", path: "/doctor/prescriptions", icon: FileText },
        ];
      case "receptionist":
        return [
          { name: "Live Queue", path: "/receptionist", icon: UserCheck },
          { name: "Billing", path: "/receptionist/billing", icon: FileText },
        ];
      case "patient":
        return [
          { name: "Dashboard", path: "/patient", icon: LayoutDashboard },
          { name: "Book Appointment", path: "/patient/book", icon: Calendar },
        ];
      default:
        return [];
    }
  };

  const navItems = getNavItems();

  return (
    <aside className="w-64 bg-white dark:bg-slate-850 border-r border-slate-200 dark:border-slate-800 flex flex-col justify-between h-screen sticky top-0">
      <div>
        {/* Brand Logo */}
        <div className="p-6 flex items-center gap-3 border-b border-slate-100 dark:border-slate-800">
          <div className="p-2 bg-brand-600 rounded-xl text-white">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-extrabold text-slate-900 dark:text-white text-base leading-tight">
              SmartClinic
            </h1>
            <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider">
              Management System
            </p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <RouterLink
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? "bg-brand-50 dark:bg-brand-950/50 text-brand-600 dark:text-brand-400"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.name}
              </RouterLink>
            );
          })}
        </nav>
      </div>

      {/* User Footer / Logout */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-full bg-brand-100 dark:bg-brand-900 text-brand-700 dark:text-brand-300 font-bold flex items-center justify-center text-xs">
            {user?.name?.[0] || "U"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
              {user?.name || "User"}
            </p>
            <p className="text-[10px] text-slate-400 capitalize truncate">
              {user?.role || "Guest"}
            </p>
          </div>
        </div>

        <button
          onClick={logout}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </aside>
  );
}