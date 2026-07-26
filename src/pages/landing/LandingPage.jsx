import React from "react";
import { Link } from "react-router-dom";
import Button from "../../components/common/Button";
import { Activity, Shield, Users, Clock, Calendar, CheckCircle2, ArrowRight } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100">
      
      {/* Top Navigation */}
      <header className="h-20 border-b border-slate-200/80 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md fixed top-0 inset-x-0 z-40 px-6 lg:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center text-white shadow-md shadow-brand-500/20">
            <Activity className="w-6 h-6" />
          </div>
          <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-brand-600 to-emerald-600 bg-clip-text text-transparent">
            SmartClinic
          </span>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/login">
            <Button variant="ghost">Sign In</Button>
          </Link>
          <Link to="/login">
            <Button variant="primary" icon={ArrowRight}>Live Demo</Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-36 pb-20 px-6 lg:px-12 max-w-7xl mx-auto text-center space-y-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/60 text-brand-600 dark:text-brand-400 border border-brand-200 dark:border-brand-800 text-xs font-semibold">
          <Shield className="w-3.5 h-3.5" /> Next-Gen Enterprise Healthcare SaaS
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight">
          Modernizing Patient Care with{" "}
          <span className="bg-gradient-to-r from-brand-600 to-emerald-500 bg-clip-text text-transparent">
            Smart Queue & EHR Management
          </span>
        </h1>

        <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg max-w-2xl mx-auto">
          Streamline clinic operations, digitize medical prescriptions, and shorten patient wait times with our role-based smart management system.
        </p>

        <div className="flex justify-center gap-4 pt-4">
          <Link to="/login">
            <Button size="lg" icon={ArrowRight}>Explore Dashboard</Button>
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 bg-white dark:bg-slate-850 border-y border-slate-200 dark:border-slate-800 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center space-y-2 mb-12">
            <h2 className="text-2xl md:text-3xl font-bold">Built for Every Healthcare Role</h2>
            <p className="text-slate-500 text-sm">Tailored workflows for Admins, Doctors, Receptionists, and Patients</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Smart Token Queue", icon: Clock, desc: "Live queue tracking that reduces waiting times by up to 40%." },
              { title: "Digital Prescriptions", icon: Activity, desc: "Build & export structured prescriptions in seconds." },
              { title: "Patient Health Portal", icon: Users, desc: "Seamless access to medical records, invoices, and lab reports." },
            ].map((f, i) => {
              const Icon = f.icon;
              return (
                <div key={i} className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-100 dark:bg-brand-900/50 text-brand-600 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-lg">{f.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}