import { useState } from "react";
import { useOutletContext, useNavigate } from "react-router";
import { ViewKardexFn } from "../layout/MainLayout";
import { WizardStep1 } from "../components/WizardStep1";
import { WizardStep2 } from "../components/WizardStep2";
import { WizardStep3 } from "../components/WizardStep3";
import { WizardStep4 } from "../components/WizardStep4";
import { WizardStep5 } from "../components/WizardStep5";
import { WizardStep6 } from "../components/WizardStep6";
import { CheckCircle2 } from "lucide-react";
import { cn } from "../components/ui/shared";
import { allEquipments } from "../data/mock";

const STEPS = [
  "L6 Verificación",
  "L7 Solicitud",
  "L8 Mantenimiento",
  "L3 Salida",
  "Kardex",
  "Desembolso",
];

export function Wizard() {
  const { openKardex } = useOutletContext<{ openKardex: ViewKardexFn }>();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);

  // Shared state across all steps
  const [selectedLab, setSelectedLab] = useState("");
  const [verifications, setVerifications] = useState<
    Record<string, { status: "sin_verificar" | "todo_bien" | "con_desperfectos"; desperfectos: number }>
  >({});
  const [requests, setRequests] = useState<
    Record<string, { status: "sin_solicitud" | "solicitud_enviada" }>
  >({});

  // Derive the first equipment with desperfectos to pass to steps 3 and 4
  const selectedEquipmentId: string | undefined = allEquipments
    .filter(e => e.lab === selectedLab && verifications[e.id]?.status === "con_desperfectos")
    .map(e => e.id)[0];

  const handleComplete = () => {
    alert("Gestión del laboratorio finalizada con éxito");
    navigate("/");
  };

  return (
    <div className="p-6 max-w-[1200px] mx-auto space-y-6 animate-in fade-in zoom-in-95 duration-200">
      {/* Stepper Navigation */}
      <div className="mb-8 px-4">
        <div className="flex items-center justify-between relative max-w-5xl mx-auto">
          <div className="absolute left-[5%] top-[1.25rem] w-[90%] h-0.5 bg-gray-200 -z-10"></div>
          {STEPS.map((step, index) => {
            const stepNum = index + 1;
            const isActive = stepNum === currentStep;
            const isPast = stepNum < currentStep;

            return (
              <div key={stepNum} className="flex flex-col items-center gap-2 w-28 relative">
                <div
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 transition-colors bg-[#F8F9FA] z-10",
                    isActive ? "bg-[#28A745] text-white border-[#28A745]" :
                    isPast ? "bg-[#28A745] text-white border-[#28A745]" :
                    "bg-white text-gray-400 border-gray-300"
                  )}
                >
                  {isPast ? <CheckCircle2 className="w-5 h-5" /> : stepNum}
                </div>
                <span className={cn(
                  "text-[10px] md:text-xs font-bold uppercase tracking-wider text-center px-1 leading-tight",
                  isActive ? "text-slate-800" : isPast ? "text-slate-600" : "text-gray-400"
                )}>
                  {step}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Step Content */}
      {currentStep === 1 && (
        <WizardStep1
          onNext={() => setCurrentStep(2)}
          selectedLab={selectedLab}
          setSelectedLab={setSelectedLab}
          verifications={verifications}
          setVerifications={setVerifications}
        />
      )}

      {currentStep === 2 && (
        <WizardStep2
          onPrev={() => setCurrentStep(1)}
          onNext={() => setCurrentStep(3)}
          selectedLab={selectedLab}
          verifications={verifications}
          requests={requests}
          setRequests={setRequests}
        />
      )}

      {currentStep === 3 && (
        <WizardStep3
          onPrev={() => setCurrentStep(2)}
          onNext={() => setCurrentStep(4)}
          selectedLab={selectedLab}
          equipmentId={selectedEquipmentId}
        />
      )}

      {currentStep === 4 && (
        <WizardStep4
          onPrev={() => setCurrentStep(3)}
          onComplete={() => setCurrentStep(5)}
          selectedLab={selectedLab}
          equipmentId={selectedEquipmentId}
        />
      )}

      {currentStep === 5 && (
        <WizardStep5
          onPrev={() => setCurrentStep(4)}
          onNext={() => setCurrentStep(6)}
          selectedLab={selectedLab}
        />
      )}

      {currentStep === 6 && (
        <WizardStep6
          onPrev={() => setCurrentStep(5)}
          onComplete={handleComplete}
          selectedLab={selectedLab}
        />
      )}
    </div>
  );
}