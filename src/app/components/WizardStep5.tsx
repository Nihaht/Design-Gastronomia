import { Card, Button, Badge } from "./ui/shared";
import { ArrowLeft, ArrowRight, Clock, ShieldCheck, User } from "lucide-react";
import { allEquipments, kardexHistory } from "../data/mock";

interface WizardStep5Props {
  onPrev: () => void;
  onNext: () => void;
  selectedLab: string;
}

export function WizardStep5({ onPrev, onNext, selectedLab }: WizardStep5Props) {
  const filteredEquipments = allEquipments.filter(e => e.lab === selectedLab);

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-gray-200 pb-4">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">Paso 5: Actualización de Kardex</h2>
            <p className="text-slate-500 text-sm mt-1">Registro de intervenciones realizadas en esta gestión.</p>
          </div>
          <Badge variant="default" className="bg-slate-100 text-slate-700">Laboratorio: {selectedLab}</Badge>
        </div>

        <div className="space-y-6">
          {filteredEquipments.slice(0, 3).map((eq) => {
            const history = kardexHistory[eq.id] || [];
            if (history.length === 0) return null;
            const lastRecord = history[0];

            return (
              <div key={eq.id} className="border border-gray-200 rounded-xl overflow-hidden bg-white">
                <div className="bg-slate-50 p-4 border-b border-gray-200 flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-slate-800">{eq.nombre}</h3>
                    <span className="text-xs text-slate-500 font-medium">Inv: {eq.id}</span>
                  </div>
                  <Badge variant="success" className="bg-[#28A745]/10 text-[#28A745] border-[#28A745]/20">
                    <ShieldCheck className="w-3.5 h-3.5 mr-1" /> Kardex Actualizado
                  </Badge>
                </div>
                <div className="p-4 flex flex-col md:flex-row gap-6">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-slate-400" />
                      <span className="text-sm font-semibold text-slate-700">{lastRecord.fecha}</span>
                    </div>
                    <p className="text-sm text-slate-600">
                      <strong>Acción:</strong> {lastRecord.accion}
                    </p>
                    <p className="text-sm text-slate-600">
                      <strong>Detalle:</strong> {lastRecord.detalle}
                    </p>
                  </div>
                  <div className="flex-1 bg-[#F8F9FA] p-3 rounded-lg border border-gray-100 space-y-2 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Responsable:</span>
                      <span className="font-medium text-slate-800 flex items-center gap-1.5"><User className="w-3.5 h-3.5" /> {lastRecord.tecnico}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-500">Costo Bs.:</span>
                      <span className="font-bold text-slate-800">{lastRecord.costo || "0"} Bs.</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      <div className="flex justify-between mt-8">
        <Button variant="outline" onClick={onPrev} className="gap-2 h-12 px-6">
          <ArrowLeft className="w-4 h-4" /> Volver a L3
        </Button>
        <Button onClick={onNext} className="gap-2 bg-[#3B82F6] hover:bg-blue-700 text-white font-bold h-12 px-8">
          Avanzar a Desembolso <ArrowRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}
