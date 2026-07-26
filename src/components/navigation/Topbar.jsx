import React from "react";
import { Bell, Search, Sun, Moon } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

export default function Topbar() {
  const { user } = useAuth();

  return (
    <header className="h-16 bg-white dark:bg-slate-850 border-b border-slate-200 dark:border-slate-800 px-6 flex items-center justify-between sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-200">
          Welcome back, <span className="text-brand-600">{user?.name || "User"}</span> 👋
        </h2>
      </div>

      <div className="flex items-center gap-3">
        <button className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors relative">
          <Bell className="w-4 h-4" />
          <span className="w-2 h-2 bg-rose-500 rounded-full absolute top-2 right-2"></span>
        </button>
      </div>
    </header>
  );
}