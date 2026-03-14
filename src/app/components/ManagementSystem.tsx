import { useState } from "react";
import { Badge, Button, Card, cn } from "./ui/shared";
import { ChevronDown, Plus, AlertTriangle, Check, Calendar, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function ManagementSystem() {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [year, setYear] = useState("2025");
  const [semester, setSemester] = useState("I");

  const closeDropdown = () => setIsOpen(false);

  return (
    <div className="relative inline-block ml-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 bg-white border border-gray-200 shadow-sm rounded-lg px-3 py-1.5 hover:bg-gray-50 transition-colors focus:outline-none"
      >
        <span className="text-sm font-semibold text-slate-800">Gestión 2025-I</span>
        <span className="text-xs text-slate-500">| Junio – Julio 2025</span>
        <ChevronDown className="w-4 h-4 text-slate-400" />
      </button>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 mt-2 w-72 bg-white rounded-xl shadow-lg border border-gray-200 py-2 z-50"
          >
            <div className="px-4 py-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
              Gestiones Disponibles
            </div>
            
            <button className="w-full text-left px-4 py-2.5 bg-[#28A745]/5 hover:bg-[#28A745]/10 flex items-center justify-between group transition-colors">
              <div>
                <div className="text-sm font-bold text-[#28A745]">Gestión 2025-I</div>
                <div className="text-xs text-slate-500">Junio – Julio 2025</div>
              </div>
              <Check className="w-4 h-4 text-[#28A745] opacity-100" />
            </button>
            
            <button className="w-full text-left px-4 py-2.5 hover:bg-slate-50 flex items-center justify-between group transition-colors opacity-70">
              <div>
                <div className="text-sm font-semibold text-slate-600">Gestión 2024-II</div>
                <div className="text-xs text-slate-500">Diciembre – Enero 2024</div>
              </div>
              <Badge variant="default" className="text-[10px]">Archivada</Badge>
            </button>

            <div className="my-1 border-t border-gray-100"></div>
            
            <button 
              onClick={() => { setIsModalOpen(true); setIsOpen(false); setStep(1); }}
              className="w-full text-left px-4 py-2 hover:bg-slate-50 flex items-center gap-2 text-sm font-semibold text-[#3B82F6] transition-colors"
            >
              <Plus className="w-4 h-4" /> Nueva Gestión Semestral
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background Overlay to close dropdown */}
      {isOpen && (
        <div className="fixed inset-0 z-40" onClick={closeDropdown}></div>
      )}

      {/* Modal Wizard */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-md relative z-10 overflow-hidden flex flex-col"
            >
              <div className="bg-slate-900 text-white px-6 py-4 flex items-center gap-3">
                <Calendar className="w-5 h-5 text-blue-400" />
                <h2 className="text-lg font-bold">Asistente de Inicio de Gestión</h2>
              </div>
              
              <div className="p-6">
                {step === 1 ? (
                  <div className="space-y-5">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Año de Gestión</label>
                        <input 
                          type="number" 
                          value={year} 
                          onChange={(e) => setYear(e.target.value)}
                          className="w-full h-10 px-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-semibold text-slate-700 mb-1">Semestre</label>
                        <div className="flex gap-2 p-1 bg-slate-100 rounded-lg">
                          <button
                            onClick={() => setSemester("I")}
                            className={cn(
                              "flex-1 py-2 text-sm font-semibold rounded-md transition-colors",
                              semester === "I" ? "bg-white text-slate-800 shadow-sm border border-gray-200" : "text-slate-500 hover:text-slate-700"
                            )}
                          >
                            I — Jun/Jul
                          </button>
                          <button
                            onClick={() => setSemester("II")}
                            className={cn(
                              "flex-1 py-2 text-sm font-semibold rounded-md transition-colors",
                              semester === "II" ? "bg-white text-slate-800 shadow-sm border border-gray-200" : "text-slate-500 hover:text-slate-700"
                            )}
                          >
                            II — Dic/Ene
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg text-center">
                      <span className="text-xs text-slate-500 block mb-1">Vista Previa</span>
                      <span className="text-sm font-bold text-[#3B82F6]">
                        Gestión {year}-{semester} | {semester === "I" ? "Jun – Jul" : "Dic – Ene"} {year}
                      </span>
                    </div>

                    <div className="flex items-start gap-3 p-3 bg-[#FFC107]/10 border border-[#FFC107]/30 rounded-lg text-yellow-800">
                      <AlertTriangle className="w-5 h-5 shrink-0 text-[#FFC107]" />
                      <p className="text-xs font-medium leading-relaxed">
                        <strong className="block mb-0.5">Atención:</strong>
                        Al activar esta nueva gestión, todos los mantenimientos de la gestión actual serán archivados automáticamente y se iniciará un periodo en blanco.
                      </p>
                    </div>

                    <div className="flex justify-end pt-2">
                      <Button onClick={() => setStep(2)} className="w-full sm:w-auto gap-2">
                        Siguiente <ArrowRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="text-center space-y-2">
                      <div className="w-16 h-16 bg-blue-50 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Check className="w-8 h-8" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-900">Confirmar Activación</h3>
                      <p className="text-sm text-slate-500">Revise los datos antes de proceder.</p>
                    </div>

                    <Card className="p-4 bg-slate-50 border-gray-100 flex flex-col items-center justify-center text-center">
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Se activará</span>
                      <span className="text-xl font-black text-slate-800">Gestión {year}-{semester}</span>
                      <span className="text-sm text-slate-500 mt-1">{semester === "I" ? "Junio – Julio" : "Diciembre – Enero"} {year}</span>
                    </Card>

                    <div className="flex gap-3 pt-2">
                      <Button variant="outline" onClick={() => setIsModalOpen(false)} className="flex-1">
                        Cancelar
                      </Button>
                      <Button 
                        onClick={() => { setIsModalOpen(false); setStep(1); }} 
                        className="flex-1 bg-[#28A745] hover:bg-green-700"
                      >
                        Activar Gestión
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}