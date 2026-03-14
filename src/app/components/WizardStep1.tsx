import { useState } from "react";
import { Card, Button, Badge, cn } from "./ui/shared";
import { CheckCircle2, ChevronDown, Check, AlertTriangle, ArrowRight } from "lucide-react";
import { allEquipments } from "../data/mock";

interface VerificationState {
  status: "sin_verificar" | "todo_bien" | "con_desperfectos";
  desperfectos: number;
}

interface WizardStep1Props {
  onNext: () => void;
  selectedLab: string;
  setSelectedLab: (lab: string) => void;
  verifications: Record<string, VerificationState>;
  setVerifications: (v: Record<string, VerificationState>) => void;
}

export function WizardStep1({ onNext, selectedLab, setSelectedLab, verifications, setVerifications }: WizardStep1Props) {
  const [selectedEqId, setSelectedEqId] = useState<string | null>(null);

  const labs = Array.from(new Set(allEquipments.map(e => e.lab)));
  const filteredEquipments = allEquipments.filter(e => e.lab === selectedLab);

  const hasDesperfectos = Object.values(verifications).some(v => v.status === "con_desperfectos");
  const allVerified = filteredEquipments.length > 0 && filteredEquipments.every(e => verifications[e.id] && verifications[e.id].status !== "sin_verificar");

  if (selectedEqId) {
    // Show Verification Form
    return <VerificationForm 
      eqId={selectedEqId} 
      lab={selectedLab}
      onClose={() => setSelectedEqId(null)} 
      onSave={(desperfectos) => {
        setVerifications({
          ...verifications,
          [selectedEqId]: {
            status: desperfectos > 0 ? "con_desperfectos" : "todo_bien",
            desperfectos
          }
        });
        setSelectedEqId(null);
      }} 
    />;
  }

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">Paso 1: L6 Verificación</h2>
            <p className="text-slate-500 text-sm mt-1">Selecciona un ambiente para verificar sus equipos.</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-slate-700">Laboratorio / Ambiente:</span>
            <div className="relative w-64">
              <select 
                className="w-full appearance-none bg-[#F8F9FA] border border-gray-200 text-slate-700 text-sm rounded-lg px-4 py-2.5 pr-10 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
                value={selectedLab}
                onChange={(e) => setSelectedLab(e.target.value)}
              >
                <option value="">-- Selecciona un laboratorio --</option>
                {labs.map(lab => (
                  <option key={lab} value={lab}>{lab}</option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
            </div>
          </div>
        </div>

        {!selectedLab ? (
          <div className="p-12 text-center border-2 border-dashed border-gray-200 rounded-xl bg-slate-50">
            <p className="text-slate-500 font-medium">Selecciona un laboratorio para ver sus equipos.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredEquipments.map(eq => {
              const state = verifications[eq.id] || { status: "sin_verificar", desperfectos: 0 };
              
              return (
                <div key={eq.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:shadow-sm transition-shadow bg-white">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-lg text-slate-800">{eq.nombre}</span>
                      <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-1 rounded-md">Inv:{eq.id}</span>
                    </div>
                    <p className="text-sm text-slate-500 mt-1">{eq.categoria}</p>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    {state.status === "sin_verificar" && (
                      <Badge variant="secondary" className="bg-slate-100 text-slate-600 font-bold border border-slate-200">
                        Sin verificar
                      </Badge>
                    )}
                    {state.status === "todo_bien" && (
                      <Badge variant="success" className="bg-[#28A745] text-white font-bold border border-[#28A745]">
                        <Check className="w-3.5 h-3.5 mr-1" /> Todo bien
                      </Badge>
                    )}
                    {state.status === "con_desperfectos" && (
                      <Badge variant="danger" className="bg-[#DC3545] text-white font-bold border border-[#DC3545]">
                        <AlertTriangle className="w-3.5 h-3.5 mr-1" /> {state.desperfectos} desperfecto{state.desperfectos !== 1 ? 's' : ''}
                      </Badge>
                    )}
                    
                    {state.status === "sin_verificar" && (
                      <Button onClick={() => setSelectedEqId(eq.id)} variant="outline" size="sm" className="font-semibold">
                        Verificar
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>

      {selectedLab && (
        <div className="flex justify-end">
          <Button 
            onClick={onNext} 
            disabled={!allVerified}
            className="gap-2 bg-[#3B82F6] hover:bg-blue-700 text-white font-bold h-12 px-8"
          >
            Avanzar a L7 Solicitud <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      )}
    </div>
  );
}

function VerificationForm({ eqId, lab, onClose, onSave }: { eqId: string, lab: string, onClose: () => void, onSave: (desperfectos: number) => void }) {
  const eq = allEquipments.find(e => e.id === eqId);
  const [checkboxes, setCheckboxes] = useState<Record<string, boolean>>({});

  const toggle = (key: string) => {
    setCheckboxes(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    const count = Object.values(checkboxes).filter(Boolean).length;
    onSave(count);
  };

  const setAllOk = () => {
    setCheckboxes({});
    onSave(0);
  };

  return (
    <Card className="p-0 overflow-hidden shadow-xl border border-gray-200">
      <div className="p-6 border-b border-gray-200 bg-white flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Lista de Verificación Técnica</h2>
          <p className="text-slate-400 text-sm font-medium mt-1">Protocolo de inspección de estado operativo de equipos (Unidades Físicas).</p>
        </div>
        <Button variant="outline" className="text-[#28A745] border-[#28A745] font-bold" onClick={setAllOk}>
          Marcar Todo OK
        </Button>
      </div>

      <div className="p-8 bg-[#F8F9FA] space-y-8">
        {/* Identificación */}
        <div className="grid grid-cols-3 gap-6">
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase">Facultad *</label>
            <input type="text" disabled value="Ingeniería" className="w-full bg-slate-100 border border-gray-200 rounded p-2 text-sm text-slate-700" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase">Laboratorio *</label>
            <input type="text" disabled value={lab} className="w-full bg-slate-100 border border-gray-200 rounded p-2 text-sm text-slate-700" />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-400 uppercase">Unidad Física *</label>
            <input type="text" disabled value={`${eq?.nombre} (Inv:${eq?.id})`} className="w-full bg-slate-100 border border-gray-200 rounded p-2 text-sm text-slate-700 font-bold" />
          </div>
        </div>

        {/* Puntos de Control */}
        <div>
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            Puntos de Control
          </h3>
          
          <div className="grid grid-cols-2 gap-8">
            {/* Col 1 */}
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-xl border border-gray-200">
                <h4 className="font-bold text-[#3B82F6] mb-4 flex items-center gap-2">
                  Sistema de Combustión y Fluidos
                </h4>
                <div className="space-y-3">
                  {['Manguera Gas', 'Manguera Agua', 'Válvula Solenoide', 'Quemador', 'Sensor de Llama', 'Llama Piloto'].map(item => (
                    <div key={item} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                      <span className="text-sm font-bold text-slate-700">{item}</span>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" checked={!!checkboxes[item]} onChange={() => toggle(item)} className="w-4 h-4 text-red-500 rounded border-gray-300" />
                        <span className="text-xs text-slate-500">Falla</span>
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-gray-200">
                <h4 className="font-bold text-[#3B82F6] mb-4 flex items-center gap-2">
                  Mecánica y Térmica
                </h4>
                <div className="space-y-3">
                  {['Ventilador', 'Intercambiador Calor', 'Lubricación', 'Salida Vapor', 'Vapor Alta Temp'].map(item => (
                    <div key={item} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                      <span className="text-sm font-bold text-slate-700">{item}</span>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" checked={!!checkboxes[item]} onChange={() => toggle(item)} className="w-4 h-4 text-red-500 rounded border-gray-300" />
                        <span className="text-xs text-slate-500">Falla</span>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Col 2 */}
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-xl border border-gray-200">
                <h4 className="font-bold text-[#3B82F6] mb-4 flex items-center gap-2">
                  Eléctrico y Control
                </h4>
                <div className="space-y-3">
                  {['Cableado', 'Control Temperatura', 'Display LED', 'Luces', 'Alarma Sonora', 'Termocupla'].map(item => (
                    <div key={item} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                      <span className="text-sm font-bold text-slate-700">{item}</span>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" checked={!!checkboxes[item]} onChange={() => toggle(item)} className="w-4 h-4 text-red-500 rounded border-gray-300" />
                        <span className="text-xs text-slate-500">Falla</span>
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-gray-200">
                <h4 className="font-bold text-[#3B82F6] mb-4 flex items-center gap-2">
                  Estética e Higiene
                </h4>
                <div className="space-y-3">
                  {['Limpieza Interna', 'Limpieza Externa'].map(item => (
                    <div key={item} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                      <span className="text-sm font-bold text-slate-700">{item}</span>
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" checked={!!checkboxes[item]} onChange={() => toggle(item)} className="w-4 h-4 text-red-500 rounded border-gray-300" />
                        <span className="text-xs text-slate-500">Falla</span>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Evaluación Final */}
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
            Evaluación Final
          </h3>
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div>
              <label className="text-xs font-bold text-red-500 mb-2 block">Hallazgos Críticos</label>
              <textarea className="w-full border border-red-200 rounded p-3 text-sm focus:outline-none focus:border-red-400 min-h-[100px] resize-none" placeholder="Problemas graves que impiden el funcionamiento..."></textarea>
            </div>
            <div>
              <label className="text-xs font-bold text-green-500 mb-2 block">Recomendaciones</label>
              <textarea className="w-full border border-green-200 rounded p-3 text-sm focus:outline-none focus:border-green-400 min-h-[100px] resize-none" placeholder="Sugerencias de mantenimiento preventivo..."></textarea>
            </div>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-400 mb-2 block">Observaciones Formulario</label>
            <textarea className="w-full border border-gray-200 rounded p-3 text-sm focus:outline-none focus:border-[#3B82F6] min-h-[60px] resize-none"></textarea>
          </div>
        </div>

        <div className="flex justify-between items-center bg-white p-4 border border-gray-200 rounded-xl">
          <Button variant="ghost" onClick={onClose}>Cancelar</Button>
          <Button className="bg-[#3B82F6] text-white font-bold" onClick={handleSave}>
            Guardar Verificación
          </Button>
        </div>
      </div>
    </Card>
  );
}
