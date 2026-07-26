import React, { useState } from "react";
import Button from "../../components/common/Button";
import Badge from "../../components/common/Badge";
import Input from "../../components/common/Input";
import { MOCK_APPOINTMENTS } from "../../mock/data";
import { Ticket, UserPlus, CheckCircle, Clock } from "lucide-react";

export default function LiveQueuePage() {
  const [queue, setQueue] = useState(MOCK_APPOINTMENTS);
  const [patientName, setPatientName] = useState("");

  const handleGenerateToken = (e) => {
    e.preventDefault();
    if (!patientName) return;

    const newToken = {
      id: `APT-${Math.floor(1000 + Math.random() * 9000)}`,
      patientName: patientName,
      patientAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150",
      doctorName: "Dr. Sarah Jenkins",
      department: "General Medicine",
      time: "Just Now",
      date: new Date().toISOString().split("T")[0],
      status: "Pending",
      tokenNumber: `TK-${queue.length + 12}`,
      type: "Walk-in",
      fee: "$100.00",
    };

    setQueue([newToken, ...queue]);
    setPatientName("");
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Live Queue & Token Desk</h1>
          <p className="text-xs text-slate-500">Generate OPD tokens and manage walk-in patients</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Token Generator Card */}
        <div className="p-6 bg-white dark:bg-slate-850 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-card-soft space-y-4 h-fit">
          <div className="flex items-center gap-2 text-brand-600 font-bold text-sm">
            <Ticket className="w-5 h-5" /> Quick Token Generator
          </div>
          <form onSubmit={handleGenerateToken} className="space-y-4">
            <Input
              label="Patient Name"
              placeholder="e.g. John Doe"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              required
            />
            <Button type="submit" className="w-full" icon={UserPlus}>
              Issue Walk-in Token
            </Button>
          </form>
        </div>

        {/* Live Active Queue */}
        <div className="lg:col-span-2 space-y-3">
          <h2 className="text-lg font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
            <Clock className="w-5 h-5 text-emerald-500" /> Current Queue ({queue.length})
          </h2>

          <div className="space-y-3">
            {queue.map((item) => (
              <div
                key={item.id}
                className="p-4 bg-white dark:bg-slate-850 rounded-xl border border-slate-200 dark:border-slate-800 flex items-center justify-between"
              >
                <div className="flex items-center gap-4">
                  <span className="w-12 h-12 rounded-xl bg-brand-50 dark:bg-brand-950 text-brand-600 font-extrabold flex items-center justify-center text-sm border border-brand-200 dark:border-brand-800">
                    {item.tokenNumber}
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-800 dark:text-slate-100">{item.patientName}</h4>
                    <p className="text-xs text-slate-400">{item.doctorName} • {item.type}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Badge variant={item.status === "In-Progress" ? "warning" : "info"}>
                    {item.status}
                  </Badge>
                  <Button size="sm" variant="outline" icon={CheckCircle}>
                    Call
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}