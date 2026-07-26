import React, { useState } from "react";
import Input from "../../components/common/Input";
import Button from "../../components/common/Button";
import { Plus, Trash2, Printer } from "lucide-react";

export default function PrescriptionEditor() {
  const [medicines, setMedicines] = useState([
    { name: "Amoxicillin 500mg", dosage: "1-0-1", duration: "5 Days", notes: "After meals" },
  ]);

  const addMedicine = () => {
    setMedicines([...medicines, { name: "", dosage: "1-0-1", duration: "3 Days", notes: "" }]);
  };

  const removeMedicine = (index) => {
    setMedicines(medicines.filter((_, i) => i !== index));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Prescription Builder (Rx)</h1>
          <p className="text-xs text-slate-500">Compose and issue medical prescription</p>
        </div>
        <Button variant="primary" icon={Printer} onClick={() => window.print()}>
          Print Prescription
        </Button>
      </div>

      <div className="p-8 bg-white dark:bg-slate-850 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
        <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-6">
          <div>
            <h2 className="text-xl font-bold text-brand-600">SmartClinic Medical Center</h2>
            <p className="text-xs text-slate-500">Dr. Sarah Jenkins (MBBS, MD - Cardiology)</p>
          </div>
          <div className="text-right text-xs text-slate-500">
            <p>Date: {new Date().toLocaleDateString()}</p>
            <p>Rx ID: RX-2026-9901</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-xl text-xs">
          <div><strong className="text-slate-500">Patient:</strong> Eleanor Vance</div>
          <div><strong className="text-slate-500">Age/Gender:</strong> 32 / Female</div>
          <div><strong className="text-slate-500">Blood Group:</strong> O+</div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-sm uppercase tracking-wider text-slate-500">Prescribed Medicines</h3>
            <Button size="sm" variant="outline" icon={Plus} onClick={addMedicine}>Add Medicine</Button>
          </div>

          {medicines.map((med, idx) => (
            <div key={idx} className="grid grid-cols-12 gap-2 items-center">
              <div className="col-span-5">
                <Input
                  placeholder="Medicine Name (e.g. Paracetamol 500mg)"
                  value={med.name}
                  onChange={(e) => {
                    const list = [...medicines];
                    list[idx].name = e.target.value;
                    setMedicines(list);
                  }}
                />
              </div>
              <div className="col-span-2">
                <Input
                  placeholder="Dosage (1-0-1)"
                  value={med.dosage}
                  onChange={(e) => {
                    const list = [...medicines];
                    list[idx].dosage = e.target.value;
                    setMedicines(list);
                  }}
                />
              </div>
              <div className="col-span-2">
                <Input
                  placeholder="Duration"
                  value={med.duration}
                  onChange={(e) => {
                    const list = [...medicines];
                    list[idx].duration = e.target.value;
                    setMedicines(list);
                  }}
                />
              </div>
              <div className="col-span-2">
                <Input
                  placeholder="Instructions"
                  value={med.notes}
                  onChange={(e) => {
                    const list = [...medicines];
                    list[idx].notes = e.target.value;
                    setMedicines(list);
                  }}
                />
              </div>
              <div className="col-span-1 text-center">
                <button
                  type="button"
                  onClick={() => removeMedicine(idx)}
                  className="p-2 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}