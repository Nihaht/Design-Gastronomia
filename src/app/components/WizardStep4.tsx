import { Card, Button, Badge } from "./ui/shared";
import { ArrowLeft, Printer, CheckCircle2 } from "lucide-react";
import { allEquipments } from "../data/mock";

interface WizardStep4Props {
  onPrev: () => void;
  onComplete: () => void;
  selectedLab?: string;
  equipmentId?: string;
}

export function WizardStep4({ onPrev, onComplete, selectedLab, equipmentId }: WizardStep4Props) {
  const equipment = allEquipments.find(e => e.id === equipmentId);
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Paso 4: L3 Salida para Mantenimiento Externo</h2>
          {selectedLab && (
            <Badge variant="default" className="bg-slate-100 text-slate-700 border border-slate-200 px-3 py-1 text-sm mt-2">
              Laboratorio: {selectedLab}
            </Badge>
          )}
        </div>
        <Button variant="outline" className="gap-2 bg-white font-bold text-slate-700">
          <Printer className="w-4 h-4" /> Imprimir L3
        </Button>
      </div>

      {/* A4 Frame Simulation */}
      <div className="flex justify-center w-full overflow-x-auto pb-4">
        <div className="bg-white border border-gray-200 shadow-lg shrink-0" style={{ width: "794px", minHeight: "1123px", padding: "40px" }}>
          
          {/* Header */}
          <div className="flex items-center justify-between border-b-2 border-slate-800 pb-6 mb-8">
            <div className="w-[120px] h-[60px] bg-[#E0E0E0] rounded flex items-center justify-center">
              <span className="text-xs text-slate-500 font-semibold uppercase tracking-widest">Logo</span>
            </div>
            <div className="text-center flex-1 px-4">
              <h1 className="text-xl font-black text-slate-900 uppercase tracking-wide">Acta de Salida — Mantenimiento Externo</h1>
              <p className="text-sm text-slate-600 font-medium mt-1">Gestión 2025-I | Junio – Julio 2025</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-bold text-red-700">N° ACT-2025-0047</p>
            </div>
          </div>

          {/* Body Columns */}
          <div className="grid grid-cols-2 gap-10">
            {/* Left Column */}
            <div>
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 border-b border-gray-200 pb-2">Datos del Equipo</h3>
              <div className="space-y-4 text-sm">
                <div>
                  <span className="block text-xs font-semibold text-slate-500 uppercase">Código / Inventario</span>
                  <span className="font-bold text-slate-800">{equipment ? `Inv: ${equipment.id}` : "Inv: 34745"}</span>
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-500 uppercase">Nombre del equipo</span>
                  <span className="font-bold text-slate-800">{equipment?.nombre ?? "Campana Extracción WILDA"}</span>
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-500 uppercase">Categoría / Subconjunto</span>
                  <span className="font-bold text-slate-800">{equipment?.categoria ?? "Equipos de Ventilación"}</span>
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-500 uppercase">Laboratorio de origen</span>
                  <span className="font-bold text-slate-800">{equipment?.lab ?? selectedLab ?? "H-1"}</span>
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-500 uppercase">Estado al salir (Observaciones)</span>
                  <div className="mt-1 p-3 bg-slate-50 border border-gray-200 rounded min-h-[80px] text-slate-700">
                    Requiere limpieza profunda, presenta ruido anómalo en el motor principal y falla de rodamientos.
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div>
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 border-b border-gray-200 pb-2">Datos del Servicio Externo</h3>
              <div className="space-y-4 text-sm">
                <div>
                  <span className="block text-xs font-semibold text-slate-500 uppercase">Empresa Prestadora</span>
                  <input type="text" className="w-full mt-1 p-2 border border-gray-300 rounded focus:outline-none focus:border-slate-500" defaultValue="Técnicos Industriales S.R.L." />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-500 uppercase">NIT / RUC</span>
                  <input type="text" className="w-full mt-1 p-2 border border-gray-300 rounded focus:outline-none focus:border-slate-500" defaultValue="4829104018" />
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-500 uppercase">Dirección y Teléfono</span>
                  <input type="text" className="w-full mt-1 p-2 border border-gray-300 rounded focus:outline-none focus:border-slate-500" defaultValue="Av. Principal #123 - 76543210" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="block text-xs font-semibold text-slate-500 uppercase">Fecha Salida</span>
                    <input type="date" className="w-full mt-1 p-2 border border-gray-300 rounded focus:outline-none focus:border-slate-500" defaultValue="2025-06-15" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-slate-500 uppercase">Retorno Est.</span>
                    <input type="date" className="w-full mt-1 p-2 border border-gray-300 rounded focus:outline-none focus:border-slate-500" defaultValue="2025-06-25" />
                  </div>
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-500 uppercase">Servicio Solicitado</span>
                  <textarea className="w-full mt-1 p-2 border border-gray-300 rounded min-h-[80px] focus:outline-none focus:border-slate-500 resize-none" defaultValue="Mantenimiento correctivo de motor y lubricación del sistema de extracción."></textarea>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Signatures */}
          <div className="mt-32 grid grid-cols-3 gap-8 items-end text-center">
            <div>
              <div className="border-t border-slate-400 w-full mb-2"></div>
              <p className="text-xs font-bold text-slate-800">Responsable de Entrega</p>
              <p className="text-xs text-slate-500">Nombre / Firma</p>
            </div>
            <div className="flex justify-center">
              <div className="w-[120px] h-[120px] bg-[#E0E0E0] rounded-full flex items-center justify-center opacity-70">
                <span className="text-xs text-slate-500 font-semibold uppercase">Sello</span>
              </div>
            </div>
            <div>
              <div className="border-t border-slate-400 w-full mb-2"></div>
              <p className="text-xs font-bold text-slate-800">Recepción Empresa Externa</p>
              <p className="text-xs text-slate-500">Nombre / Firma</p>
            </div>
          </div>

        </div>
      </div>

      <div className="bg-white p-6 flex justify-between items-center rounded-xl shadow-sm border border-gray-200">
        <Button variant="outline" onClick={onPrev} className="gap-2">
          <ArrowLeft className="w-4 h-4" /> Volver a L8
        </Button>
        <Button onClick={onComplete} className="gap-2 bg-[#3B82F6] hover:bg-blue-700 text-white font-bold px-8">
          Avanzar a Kardex <CheckCircle2 className="w-5 h-5 ml-1" />
        </Button>
      </div>
    </div>
  );
}