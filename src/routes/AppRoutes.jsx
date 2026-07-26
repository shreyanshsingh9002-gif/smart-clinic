import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "../layouts/DashboardLayout";
import LandingPage from "../pages/landing/LandingPage";
import LoginPage from "../pages/auth/LoginPage";
import AdminDashboard from "../pages/admin/AdminDashboard";
import DoctorDashboard from "../pages/doctor/DoctorDashboard";
import PrescriptionEditor from "../pages/doctor/PrescriptionEditor";
import LiveQueuePage from "../pages/receptionist/LiveQueuePage";
import PatientDashboard from "../pages/patient/PatientDashboard";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />

      {/* Admin Portal */}
      <Route
        path="/admin/*"
        element={
          <DashboardLayout>
            <AdminDashboard />
          </DashboardLayout>
        }
      />

      {/* Doctor Portal */}
      <Route
        path="/doctor"
        element={
          <DashboardLayout>
            <DoctorDashboard />
          </DashboardLayout>
        }
      />
      <Route
        path="/doctor/prescriptions"
        element={
          <DashboardLayout>
            <PrescriptionEditor />
          </DashboardLayout>
        }
      />

      {/* Receptionist Portal */}
      <Route
        path="/receptionist/*"
        element={
          <DashboardLayout>
            <LiveQueuePage />
          </DashboardLayout>
        }
      />

      {/* Patient Portal */}
      <Route
        path="/patient/*"
        element={
          <DashboardLayout>
            <PatientDashboard />
          </DashboardLayout>
        }
      />

      {/* Fallback redirect */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}