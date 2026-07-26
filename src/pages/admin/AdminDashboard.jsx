import React from "react";
import StatsCard from "../../components/dashboard/StatsCard";
import DataTable from "../../components/common/DataTable";
import Badge from "../../components/common/Badge";
import { MOCK_STATS, MOCK_DOCTORS, MOCK_APPOINTMENTS } from "../../mock/data";
import { UserPlus, Download } from "lucide-react";
import Button from "../../components/common/Button";

export default function AdminDashboard() {
  const doctorColumns = [
    {
      header: "Doctor",
      cell: (row) => (
        <div className="flex items-center gap-3">
          <img src={row.avatar} alt={row.name} className="w-9 h-9 rounded-full object-cover" />
          <div>
            <p className="font-semibold text-slate-800 dark:text-slate-100">{row.name}</p>
            <p className="text-xs text-slate-400">{row.specialization}</p>
          </div>
        </div>
      ),
    },
    { header: "Experience", accessorKey: "experience" },
    { header: "Rating", accessorKey: "rating" },
    {
      header: "Status",
      cell: (row) => (
        <Badge variant={row.status === "Active" ? "success" : "warning"}>
          {row.status}
        </Badge>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Clinic Overview
          </h1>
          <p className="text-xs text-slate-500">Real-time stats and management overview</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" icon={Download} size="sm">Export Report</Button>
          <Button variant="primary" icon={UserPlus} size="sm">Add Doctor</Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {MOCK_STATS.map((stat, idx) => (
          <StatsCard
            key={idx}
            title={stat.title}
            value={stat.value}
            change={stat.change}
            trend={stat.trend}
            period={stat.period}
            iconName={stat.icon}
          />
        ))}
      </div>

      {/* Main Tables */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100">Doctor Roster</h2>
        <DataTable columns={doctorColumns} data={MOCK_DOCTORS} searchPlaceholder="Search doctors..." />
      </div>
    </div>
  );
}