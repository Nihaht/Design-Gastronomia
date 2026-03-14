import { useState } from "react";
import { Card, Button, Badge, cn } from "./ui/shared";
import { allEquipments } from "../data/mock";
import { ChevronDown, ArrowRight, ArrowLeft, CheckCircle2 } from "lucide-react";

interface RequestState {
  status: "sin_solicitud" | "solicitud_enviada";
}

interface WizardStep2Props {
  onPrev: () => void;
  onNext: () => void;
  selectedLab: string;
  verifications: Record<string, { status: string; desperfectos: number }>;
  requests: Record<string, RequestState>;
  setRequests: (r: Record<string, RequestState>) => void;
}

export function WizardStep2({ onPrev, onNext, selectedLab, verifications, requests, setRequests }: WizardStep2Props) {
  const [selectedEqId, setSelectedEqId] = useState<string | null>(null);

  // Solamente los equipos que en L6 quedaron con N desperfectos
  const filteredEquipments = allEquipments.filter(e => 
    e.lab === selectedLab && verifications[e.id]?.status === "con_desperfectos"
  );

  const allRequested = filteredEquipments.length > 0 && filteredEquipments.every(e => requests[e.id]?.status === "solicitud_enviada");

  if (selectedEqId) {
    return <RequestForm 
      eqId={selectedEqId} 
      lab={selectedLab}
      onClose={() => setSelectedEqId(null)} 
      onSave={() => {
        setRequests({
          ...requests,
          [selectedEqId]: { status: "solicitud_enviada" }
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
            <h2 className="text-xl font-bold tracking-tight text-slate-900">Paso 2: L7 Solicitud</h2>
            <p className="text-slate-500 text-sm mt-1">Genera la solicitud de mantenimiento para los equipos con desperfectos.</p>
          </div>
          <Badge variant="default" className="bg-slate-100 text-slate-700 border border-slate-200 px-3 py-1">
            Laboratorio: {selectedLab}
          </Badge>
        </div>

        {filteredEquipments.length === 0 ? (
          <div className="p-12 text-center border-2 border-dashed border-gray-200 rounded-xl bg-slate-50">
            <p className="text-slate-500 font-medium">No hay equipos con desperfectos en este laboratorio.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredEquipments.map(eq => {
              const reqState = requests[eq.id] || { status: "sin_solicitud" };
              
              return (
                <div key={eq.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:shadow-sm transition-shadow bg-white">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-lg text-slate-800">{eq.nombre}</span>
                      <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-1 rounded-md">Inv:{eq.id}</span>
                    </div>
                    <p className="text-sm text-slate-500 mt-1">
                      {verifications[eq.id]?.desperfectos} desperfecto(s) reportado(s)
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    {reqState.status === "sin_solicitud" && (
                      <Badge variant="secondary" className="bg-slate-100 text-slate-600 font-bold border border-slate-200">
                        Sin solicitud
                      </Badge>
                    )}
                    {reqState.status === "solicitud_enviada" && (
                      <Badge variant="primary" className="bg-[#007BFF] text-white font-bold border border-[#007BFF]">
                        <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Solicitud enviada
                      </Badge>
                    )}
                    
                    {reqState.status === "sin_solicitud" && (
                      <Button onClick={() => setSelectedEqId(eq.id)} variant="outline" size="sm" className="font-semibold text-[#007BFF] border-[#007BFF] hover:bg-blue-50">
                        Hacer Solicitud
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={onPrev} className="gap-2 h-12 px-6">
          <ArrowLeft className="w-4 h-4" /> Volver a L6
        </Button>
        <Button 
          onClick={onNext} 
          disabled={!allRequested && filteredEquipments.length > 0}
          className="gap-2 bg-[#3B82F6] hover:bg-blue-700 text-white font-bold h-12 px-8"
        >
          Avanzar a L8 Mantenimiento <ArrowRight className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}

function RequestForm({ eqId, lab, onClose, onSave }: { eqId: string, lab: string, onClose: () => void, onSave: () => void }) {
  const eq = allEquipments.find(e => e.id === eqId);

  return (
    <Card className="p-0 overflow-hidden shadow-xl border border-gray-200">
      <div className="p-6 border-b border-gray-200 bg-white flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Formulario de Solicitud</h2>
          <p className="text-slate-400 text-sm font-medium mt-1">L7 Solicitud de Mantenimiento Correctivo.</p>
        </div>
        <Badge variant="default" className="bg-slate-100 text-slate-700">Laboratorio: {lab}</Badge>
      </div>

      <div className="p-8 bg-[#F8F9FA]">
        <div className="grid grid-cols-2 gap-8">
          {/* Ubicación y Activo */}
          <div>
            <h3 className="text-[#3B82F6] font-bold flex items-center gap-2 mb-4 border-b border-gray-200 pb-2">
              Ubicación y Activo
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-[#3B82F6] uppercase">Facultad *</label>
                <div className="mt-1 p-2 bg-slate-100 border border-gray-200 text-slate-700 text-sm rounded">Ingeniería</div>
              </div>
              <div>
                <label className="text-xs font-bold text-[#3B82F6] uppercase">Laboratorio *</label>
                <div className="mt-1 p-2 bg-slate-100 border border-gray-200 text-slate-700 text-sm rounded">{lab}</div>
              </div>
              <div>
                <label className="text-xs font-bold text-[#F59E0B] uppercase">Unidad Física Afectada *</label>
                <div className="mt-1 p-2 bg-slate-100 border border-gray-200 text-slate-700 text-sm rounded font-bold">
                  {eq?.nombre} (Inv:{eq?.id})
                </div>
              </div>

              <h3 className="text-slate-400 font-bold flex items-center gap-2 mt-8 mb-4 border-b border-gray-200 pb-2">
                Parámetros Técnicos
              </h3>
              <div>
                <label className="text-xs font-bold text-slate-500">Grado de Prioridad *</label>
                <div className="relative mt-1">
                  <select className="w-full appearance-none bg-white border border-gray-200 text-slate-700 text-sm rounded p-2 pr-8 focus:outline-none focus:ring-1 focus:ring-[#3B82F6]">
                    <option>Media</option>
                    <option>Alta</option>
                    <option>Baja</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2 top-2 pointer-events-none" />
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-500">Tiempo Estimado de Reparación</label>
                <input type="text" placeholder="Ej: 2 horas, 1 día..." className="w-full mt-1 bg-white border border-gray-200 text-slate-700 text-sm rounded p-2 focus:outline-none focus:ring-1 focus:ring-[#3B82F6]" />
              </div>
            </div>
          </div>

          {/* Naturaleza del Problema */}
          <div>
            <h3 className="text-[#3B82F6] font-bold flex items-center gap-2 mb-4 border-b border-gray-200 pb-2">
              Naturaleza del Problema
            </h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase">Descripción del Fallo *</label>
                <div className="flex">
                  <div className="w-1 bg-[#FFC107] rounded-l"></div>
                  <textarea 
                    className="w-full bg-white border border-gray-200 rounded-r p-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#3B82F6] min-h-[120px] resize-none" 
                    placeholder="Describa el fallo detectado o la asistencia técnica necesaria..."
                  ></textarea>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400">Observaciones Adicionales</label>
                <textarea 
                  className="w-full mt-1 bg-white border border-gray-200 rounded p-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#3B82F6] min-h-[80px] resize-none" 
                  placeholder="Notas adicionales o contexto..."
                ></textarea>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-8 border-t border-gray-200 pt-6">
          <Button variant="ghost" onClick={onClose}>Cancelar</Button>
          <Button className="bg-[#007BFF] hover:bg-blue-600 text-white font-bold" onClick={onSave}>
            Enviar Solicitud
          </Button>
        </div>
      </div>
    </Card>
  );
}
