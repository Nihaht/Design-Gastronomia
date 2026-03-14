import { useState } from "react";
import { Card, Button, Badge } from "./ui/shared";
import { ArrowLeft, CheckCircle2, DollarSign, FileText } from "lucide-react";
import { allEquipments } from "../data/mock";

interface DisbursementState {
  status: "sin_solicitud" | "solicitado" | "pagado";
}

interface WizardStep6Props {
  onPrev: () => void;
  onComplete: () => void;
  selectedLab: string;
}

export function WizardStep6({ onPrev, onComplete, selectedLab }: WizardStep6Props) {
  const [disbursements, setDisbursements] = useState<Record<string, DisbursementState>>({});
  const [selectedEqId, setSelectedEqId] = useState<string | null>(null);

  // Mocking "completado" equipments. In real app, filter by actual L8 status.
  const completedEquipments = allEquipments
    .filter(e => e.lab === selectedLab)
    .slice(0, 3) // simulate that some are completed
    .map((eq, i) => ({
      ...eq,
      costo: 450 + (i * 120),
      ejecutor: "PCS Proyectos",
      tipo: "Correctivo"
    }));

  const totalCosto = completedEquipments.reduce((sum, eq) => sum + eq.costo, 0);

  if (selectedEqId) {
    const eq = completedEquipments.find(e => e.id === selectedEqId);
    if (!eq) return null;

    return (
      <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95">
          <div className="p-6 border-b border-gray-200 bg-[#F8F9FA]">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-[#28A745]" /> Solicitud de Desembolso
            </h3>
            <p className="text-sm text-slate-500 mt-1">Ingresa los datos para generar la solicitud.</p>
          </div>
          <div className="p-6 space-y-6">
            <div className="bg-slate-50 border border-gray-200 p-4 rounded-lg flex justify-between items-center">
              <div>
                <p className="font-bold text-slate-800">{eq.nombre}</p>
                <p className="text-xs text-slate-500">Inv:{eq.id} • {eq.tipo}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-slate-400 uppercase">Costo Total</p>
                <p className="font-black text-xl text-[#28A745]">{eq.costo} Bs.</p>
              </div>
            </div>

            <div>
              <label className="text-sm font-bold text-slate-700 block mb-2">Descripción del Servicio</label>
              <textarea 
                className="w-full bg-white border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B82F6] min-h-[80px]"
                defaultValue={`Mantenimiento ${eq.tipo.toLowerCase()} ejecutado por ${eq.ejecutor}.`}
              />
            </div>

            <div>
              <label className="text-sm font-bold text-slate-700 block mb-2">Número de factura / comprobante</label>
              <input 
                type="text" 
                placeholder="Ej: F-2025-00123"
                className="w-full bg-white border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
              />
            </div>
          </div>
          <div className="p-6 border-t border-gray-200 flex justify-end gap-3 bg-[#F8F9FA]">
            <Button variant="ghost" onClick={() => setSelectedEqId(null)}>Cancelar</Button>
            <Button className="bg-[#007BFF] hover:bg-blue-600 text-white font-bold" onClick={() => {
              setDisbursements(prev => ({ ...prev, [selectedEqId]: { status: "solicitado" } }));
              setSelectedEqId(null);
            }}>
              <CheckCircle2 className="w-4 h-4 mr-2" /> Enviar Solicitud
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="p-6 overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 border-b border-gray-200 pb-6">
          <div>
            <h2 className="text-2xl font-black tracking-tight text-slate-900">Solicitud de Desembolso</h2>
            <p className="text-slate-500 text-sm mt-1 font-medium">Equipos con mantenimiento completado — Gestión 2025-I</p>
          </div>
          <Badge variant="default" className="bg-slate-100 text-slate-700 border border-slate-200 px-4 py-1.5 text-sm">
            Laboratorio: {selectedLab}
          </Badge>
        </div>

        {completedEquipments.length === 0 ? (
          <div className="p-12 text-center border-2 border-dashed border-gray-200 rounded-xl bg-slate-50">
            <p className="text-slate-500 font-medium">No hay equipos con mantenimiento completado en este laboratorio.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200 bg-[#F8F9FA]">
                  <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Código/Inv</th>
                  <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Nombre del equipo</th>
                  <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Tipo de servicio</th>
                  <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Costo Bs.</th>
                  <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Ejecutor</th>
                  <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider">Estado solicitud</th>
                  <th className="px-4 py-3 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Acción</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {completedEquipments.map((eq) => {
                  const state = disbursements[eq.id] || { status: "sin_solicitud" };
                  return (
                    <tr key={eq.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-4 text-sm font-semibold text-slate-600">Inv:{eq.id}</td>
                      <td className="px-4 py-4 text-sm font-bold text-slate-800">{eq.nombre}</td>
                      <td className="px-4 py-4 text-sm text-slate-600">{eq.tipo}</td>
                      <td className="px-4 py-4 text-sm font-black text-slate-900">{eq.costo} Bs.</td>
                      <td className="px-4 py-4 text-sm text-slate-600">{eq.ejecutor}</td>
                      <td className="px-4 py-4">
                        {state.status === "sin_solicitud" && (
                          <Badge variant="secondary" className="bg-slate-100 text-slate-500 font-bold border border-slate-200">Sin solicitud</Badge>
                        )}
                        {state.status === "solicitado" && (
                          <Badge variant="primary" className="bg-[#007BFF] text-white font-bold border border-[#007BFF]"><CheckCircle2 className="w-3 h-3 mr-1" /> Solicitado</Badge>
                        )}
                        {state.status === "pagado" && (
                          <Badge variant="success" className="bg-[#28A745] text-white font-bold border border-[#28A745]">Pagado</Badge>
                        )}
                      </td>
                      <td className="px-4 py-4 text-right">
                        {state.status === "sin_solicitud" && (
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="font-semibold text-[#007BFF] border-[#007BFF] hover:bg-blue-50 py-1 h-8"
                            onClick={() => setSelectedEqId(eq.id)}
                          >
                            <FileText className="w-3.5 h-3.5 mr-1.5" /> Hacer solicitud
                          </Button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </Card>

      {/* Footer */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white p-6 border border-gray-200 rounded-xl shadow-sm">
        <div className="flex items-center gap-6">
          <Button variant="outline" onClick={onPrev} className="gap-2 h-12 px-6">
            <ArrowLeft className="w-4 h-4" /> Volver a Kardex
          </Button>
          <div className="text-slate-600">
            Total general de desembolso a solicitar: <span className="text-2xl font-black text-[#28A745] ml-2">{totalCosto} Bs.</span>
          </div>
        </div>
        <Button onClick={onComplete} className="gap-2 bg-[#28A745] hover:bg-green-700 text-white font-bold h-12 px-8">
          <CheckCircle2 className="w-5 h-5" /> Finalizar Gestión del Laboratorio
        </Button>
      </div>
    </div>
  );
}
