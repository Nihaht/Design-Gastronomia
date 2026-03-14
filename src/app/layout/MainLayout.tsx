import { useState } from "react";
import { Outlet, Link, useLocation } from "react-router";
import { KardexSidebar } from "../components/KardexSidebar";
import { Activity, Bell, Settings, UserCircle2 } from "lucide-react";

export type ViewKardexFn = (equipmentId: string) => void;

export function MainLayout() {
  const [selectedKardexId, setSelectedKardexId] = useState<string | null>(null);
  const location = useLocation();

  const handleViewKardex: ViewKardexFn = (id) => {
    setSelectedKardexId(id);
  };

  const closeKardex = () => setSelectedKardexId(null);

  const isWizard = location.pathname.includes("wizard");

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col font-sans text-slate-800">
      {/* Top Navbar */}
      <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 shrink-0 z-20 sticky top-0">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2 text-[#0f172a] hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 rounded-lg bg-[#28A745] flex items-center justify-center">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="font-semibold text-lg tracking-tight">SmartLab Maint</span>
          </Link>
          
          <nav className="hidden md:flex ml-8 space-x-1">
            <Link 
              to="/" 
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${!isWizard ? "bg-slate-100 text-slate-900" : "text-slate-600 hover:bg-slate-50"}`}
            >
              Dashboard Global
            </Link>
            <Link 
              to="/wizard" 
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${isWizard ? "bg-slate-100 text-slate-900" : "text-slate-600 hover:bg-slate-50"}`}
            >
              Wizard Activo
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <button className="text-slate-400 hover:text-slate-600 p-2 rounded-full hover:bg-slate-50 transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-[#DC3545] rounded-full"></span>
          </button>
          <button className="text-slate-400 hover:text-slate-600 p-2 rounded-full hover:bg-slate-50 transition-colors">
            <Settings className="w-5 h-5" />
          </button>
          <div className="h-8 w-px bg-gray-200 mx-1"></div>
          <button className="flex items-center gap-2 hover:bg-slate-50 p-1.5 rounded-lg transition-colors">
            <UserCircle2 className="w-8 h-8 text-slate-400" />
            <div className="text-sm text-left hidden sm:block">
              <p className="font-medium text-slate-700 leading-tight">ING. SARA PEREZ</p>
              <p className="text-xs text-slate-500">Resp. Lab H-1</p>
            </div>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-x-hidden relative">
        <Outlet context={{ openKardex: handleViewKardex }} />
      </main>

      {/* Sidebar Overlay */}
      <KardexSidebar 
        isOpen={!!selectedKardexId} 
        equipmentId={selectedKardexId} 
        onClose={closeKardex} 
      />
    </div>
  );
}