import { useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Wrench, Clock, CheckCircle2, AlertTriangle, User, Banknote } from "lucide-react";
import { allEquipments, kardexHistory } from "../data/mock";
import { Badge, Button } from "./ui/shared";

interface Props {
  isOpen: boolean;
  equipmentId: string | null;
  onClose: () => void;
}

export function KardexSidebar({ isOpen, equipmentId, onClose }: Props) {
  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
    return () => { document.body.style.overflow = "unset"; };
  }, [isOpen]);

  const equipment = allEquipments.find((e) => e.id === equipmentId);
  const history = equipmentId ? kardexHistory[equipmentId] || [] : [];

  return (
    <AnimatePresence>
      {isOpen && equipment && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40"
            onClick={onClose}
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: "-100%", boxShadow: "none" }}
            animate={{ x: 0, boxShadow: "10px 0 25px -5px rgba(0, 0, 0, 0.1), 8px 0 10px -6px rgba(0, 0, 0, 0.1)" }}
            exit={{ x: "-100%", boxShadow: "none" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 left-0 bottom-0 w-full max-w-md bg-white z-50 flex flex-col border-r border-gray-200"
          >
            {/* Header */}
            <div className="bg-slate-900 text-white p-6 shrink-0 relative flex flex-col gap-2 shadow-md">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="info" className="bg-blue-500/20 text-blue-200 border-blue-400/30">
                  Kardex Histórico
                </Badge>
                <Badge variant="default" className="bg-slate-800 text-slate-300 border-slate-700">
                  Inv: {equipment.id}
                </Badge>
              </div>
              
              <h2 className="text-xl font-bold leading-tight uppercase pr-8 tracking-tight">
                {equipment.nombre}
              </h2>
              <div className="flex items-center gap-2 mt-2 text-sm text-slate-400 font-medium">
                <Wrench className="w-4 h-4" /> Laboratorio: {equipment.lab}
              </div>
            </div>

            {/* Content Body (Timeline) */}
            <div className="flex-1 overflow-y-auto bg-[#F8F9FA] p-6">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-bold text-slate-800">Línea de Intervenciones</h3>
                <Button variant="outline" size="sm" className="h-8 text-xs font-semibold gap-1.5 bg-white shadow-sm">
                  <Clock className="w-3.5 h-3.5" /> Generar PDF
                </Button>
              </div>

              {history.length > 0 ? (
                <div className="relative border-l-2 border-slate-200 ml-4 space-y-8 pb-4">
                  {history.map((record, idx) => (
                    <div key={idx} className="relative pl-8">
                      {/* Timeline Dot */}
                      <div className="absolute -left-[17px] top-2 w-8 h-8 rounded-full bg-white border-4 border-[#F8F9FA] flex items-center justify-center shrink-0 z-10 shadow-sm ring-1 ring-slate-200">
                        {record.accion.includes("Correctivo") ? (
                          <div className="w-3 h-3 bg-[#DC3545] rounded-full" />
                        ) : record.accion.includes("Preventivo") || record.accion.includes("Revisión") ? (
                          <div className="w-3 h-3 bg-[#FFC107] rounded-full" />
                        ) : (
                          <div className="w-3 h-3 bg-[#28A745] rounded-full" />
                        )}
                      </div>

                      {/* Card */}
                      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow relative">
                        {/* Little triangle arrow */}
                        <div className="absolute top-4 -left-[9px] w-4 h-4 bg-white border-l border-b border-gray-200 rotate-45 z-0"></div>
                        
                        <div className="relative z-10 flex items-start justify-between mb-3">
                          <div>
                            <span className="text-[10px] md:text-xs font-bold text-slate-400 block mb-1 uppercase tracking-wider">{record.fecha}</span>
                            <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                              {record.accion}
                            </h4>
                          </div>
                        </div>
                        
                        <p className="relative z-10 text-sm text-slate-600 mb-4 leading-relaxed bg-slate-50 p-3 rounded-lg border border-gray-100">
                          {record.detalle}
                        </p>
                        
                        <div className="relative z-10 flex flex-col gap-2 text-xs font-semibold mt-3 pt-3 border-t border-gray-100">
                          <div className="flex items-center gap-2 text-slate-500">
                            <User className="w-4 h-4 text-slate-400" />
                            Ejecutor: <span className="text-slate-700">{record.tecnico}</span>
                          </div>
                          <div className="flex items-center gap-2 text-slate-500">
                            <Banknote className="w-4 h-4 text-slate-400" />
                            Importe: <span className="text-slate-800 font-bold">{record.costo}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-64 flex flex-col items-center justify-center text-center text-slate-500">
                  <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8 text-slate-300" />
                  </div>
                  <p className="font-medium text-slate-600 mb-1">Sin historial registrado</p>
                  <p className="text-sm text-slate-400">Este equipo no cuenta con mantenimientos previos.</p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 bg-white border-t border-gray-200 shrink-0 flex justify-end">
              <Button onClick={onClose} variant="secondary" className="w-full sm:w-auto">
                Cerrar Panel
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}