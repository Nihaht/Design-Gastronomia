import { useState } from "react";
import { Card, Button, Badge, cn } from "./ui/shared";
import { Check, Plus, FileText, ArrowLeft, ArrowRight } from "lucide-react";
import { allEquipments } from "../data/mock";

interface WizardStep3Props {
  onNext: () => void;
  onPrev: () => void;
  selectedLab?: string;
  equipmentId?: string;
}

export function WizardStep3({ onNext, onPrev, selectedLab, equipmentId }: WizardStep3Props) {
  const equipment = allEquipments.find(e => e.id === equipmentId);
  const [tasks, setTasks] = useState([
    { id: 1, text: "Limpieza exterior e interior del equipo", checked: false },
    { id: 2, text: "Revisión y ajuste de componentes mecánicos", checked: false },
    { id: 3, text: "Calibración y verificación de parámetros", checked: false },
    { id: 4, text: "Revisión del sistema eléctrico / conexiones", checked: false },
    { id: 5, text: "Prueba de funcionamiento post-mantenimiento", checked: false },
    { id: 6, text: "Registro fotográfico del estado final", checked: false },
  ]);
  const [newTask, setNewTask] = useState("");

  const checkedCount = tasks.filter(t => t.checked).length;
  const progressPct = tasks.length > 0 ? Math.round((checkedCount / tasks.length) * 100) : 0;
  const isComplete = progressPct === 100;

  const handleToggle = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, checked: !t.checked } : t));
  };

  const handleAddTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, { id: Date.now(), text: newTask.trim(), checked: false }]);
      setNewTask("");
    }
  };

  return (
    <Card className="overflow-hidden">
      <div className="bg-slate-800 text-white p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight">Paso 3: L8 Mantenimiento</h2>
          <p className="text-slate-300 mt-1 text-sm font-medium">
            {equipment ? `${equipment.nombre} - Inv: ${equipment.id}` : "Selecciona un equipo"}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {selectedLab && (
            <Badge variant="default" className="bg-slate-700 text-white border-slate-600 px-3 py-1 text-sm">
              Laboratorio: {selectedLab}
            </Badge>
          )}
          <Badge variant={isComplete ? "success" : progressPct > 0 ? "warning" : "default"} className="px-3 py-1.5 text-sm">
            {isComplete ? "Completado" : progressPct > 0 ? "En Progreso" : "Pendiente"}
          </Badge>
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-lg font-bold text-slate-800 mb-6">Avance del Mantenimiento</h3>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm font-bold text-slate-700 mb-2">
            <span>Progreso Total</span>
            <span className={cn(isComplete ? "text-[#28A745]" : progressPct > 0 ? "text-[#FFC107]" : "text-slate-500")}>
              {progressPct}%
            </span>
          </div>
          <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
            <div 
              className={cn("h-full transition-all duration-500", isComplete ? "bg-[#28A745]" : "bg-[#FFC107]")}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Task List */}
        <div className="space-y-3 mb-6">
          <h4 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">Tareas de Mantenimiento</h4>
          {tasks.map((task) => (
            <label 
              key={task.id} 
              className={cn(
                "flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-colors",
                task.checked ? "bg-[#28A745]/5 border-[#28A745]/30" : "bg-white border-gray-200 hover:bg-slate-50"
              )}
            >
              <input 
                type="checkbox"
                checked={task.checked}
                onChange={() => handleToggle(task.id)}
                className="sr-only"
              />
              <div className={cn(
                "w-5 h-5 rounded flex items-center justify-center border mt-0.5 shrink-0 transition-colors",
                task.checked ? "bg-[#28A745] border-[#28A745] text-white" : "border-gray-300 bg-white"
              )}>
                {task.checked && <Check className="w-3.5 h-3.5" />}
              </div>
              <span className={cn("text-sm font-medium", task.checked ? "text-slate-600 line-through" : "text-slate-800")}>
                {task.text}
              </span>
            </label>
          ))}
        </div>

        {/* Add new task */}
        <div className="flex gap-2">
          <input 
            type="text" 
            placeholder="Nueva tarea personalizada..." 
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
            className="flex-1 h-10 px-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#3B82F6]"
          />
          <Button variant="outline" onClick={handleAddTask} className="shrink-0 gap-2 font-semibold">
            <Plus className="w-4 h-4" /> Añadir Tarea
          </Button>
        </div>
      </div>

      <div className="border-t border-gray-100 bg-slate-50 p-6 flex justify-between items-center rounded-b-xl flex-wrap gap-4">
        <Button variant="outline" onClick={onPrev} className="gap-2">
          <ArrowLeft className="w-4 h-4" /> Volver a L7
        </Button>
        
        <div className="flex items-center gap-3">
          <Button 
            disabled={!isComplete}
            variant="primary" 
            className={cn(
              "gap-2 font-bold shadow-sm transition-all",
              isComplete ? "bg-[#28A745] hover:bg-green-700" : "bg-gray-300 text-gray-500 cursor-not-allowed"
            )}
          >
            <FileText className="w-4 h-4" /> Generar Reporte L8
          </Button>
          <Button onClick={onNext} className="gap-2 bg-slate-900 hover:bg-slate-800">
            Avanzar a L3 Salida <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}