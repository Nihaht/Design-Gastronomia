import { Card } from "./ui/shared";
import { AlertCircle, Clock } from "lucide-react";

function getBarColor(pct: number) {
  if (pct >= 80) return "bg-[#28A745]";
  if (pct >= 50) return "bg-[#FFC107]";
  return "bg-[#DC3545]";
}

export function LabProgress() {
  const labs = [
    { name: "Civil", completed: 12, total: 15, pct: 78 },
    { name: "H-1", completed: 9, total: 15, pct: 60 },
    { name: "Química", completed: 6, total: 15, pct: 40 },
    { name: "Electrónica", completed: 3, total: 15, pct: 20 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Bars */}
      <Card className="p-5 lg:col-span-2">
        <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-5">Avance por Laboratorio</h3>
        <div className="space-y-4">
          {labs.map((lab) => {
            const color = getBarColor(lab.pct);
            return (
              <div key={lab.name} className="flex items-center gap-4">
                <span className="w-20 text-sm font-semibold text-slate-700">{lab.name}</span>
                <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden flex">
                  <div
                    className={`h-full ${color} transition-all duration-500`}
                    style={{ width: `${lab.pct}%` }}
                  />
                </div>
                <div className="w-12 text-right text-sm font-bold text-slate-800">{lab.pct}%</div>
                <div className="w-20 text-right text-xs text-slate-500">{lab.completed}/{lab.total} eq.</div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Alerts */}
      <Card className="p-0 overflow-hidden flex flex-col">
        <div className="px-4 py-3 bg-[#DC3545]/10 border-b border-[#DC3545]/20 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-[#DC3545]" />
          <h3 className="text-xs font-bold text-red-800 uppercase tracking-wider">Vencidos</h3>
        </div>
        <div className="p-4 space-y-3 bg-white">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-semibold text-slate-800">Horno PINZUAR</p>
              <p className="text-xs text-slate-500">Civil</p>
            </div>
            <span className="text-[10px] font-bold text-[#DC3545] bg-[#DC3545]/10 px-2 py-0.5 rounded-full">Hace 5 días</span>
          </div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-semibold text-slate-800">Balanza OHAUS</p>
              <p className="text-xs text-slate-500">H-1</p>
            </div>
            <span className="text-[10px] font-bold text-[#DC3545] bg-[#DC3545]/10 px-2 py-0.5 rounded-full">Hace 2 días</span>
          </div>
        </div>

        <div className="px-4 py-3 bg-[#FFC107]/10 border-y border-[#FFC107]/20 flex items-center gap-2 mt-auto">
          <Clock className="w-4 h-4 text-[#FFC107]" />
          <h3 className="text-xs font-bold text-yellow-800 uppercase tracking-wider">Próximos a Vencer</h3>
        </div>
        <div className="p-4 space-y-3 bg-white">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-semibold text-slate-800">Fermentador INOX</p>
              <p className="text-xs text-slate-500">H-1</p>
            </div>
            <span className="text-[10px] font-bold text-yellow-800 bg-[#FFC107]/20 px-2 py-0.5 rounded-full">En 3 días</span>
          </div>
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm font-semibold text-slate-800">Campana WILDA</p>
              <p className="text-xs text-slate-500">H-1</p>
            </div>
            <span className="text-[10px] font-bold text-yellow-800 bg-[#FFC107]/20 px-2 py-0.5 rounded-full">En 6 días</span>
          </div>
        </div>
      </Card>
    </div>
  );
}