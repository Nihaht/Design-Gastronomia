import { useState } from "react";
import { useOutletContext, Link } from "react-router";
import { allEquipments } from "../data/mock";
import { ViewKardexFn } from "../layout/MainLayout";
import { Card, Button, Badge } from "../components/ui/shared";
import { ManagementSystem } from "../components/ManagementSystem";
import { LabProgress } from "../components/LabProgress";
import { AlertCircle, Play, MoreVertical, Filter, ChevronDown } from "lucide-react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export function Dashboard() {
  const { openKardex } = useOutletContext<{ openKardex: ViewKardexFn }>();

  // Filter state
  const [filterLab, setFilterLab] = useState("");
  const [filterCategoria, setFilterCategoria] = useState("");
  const [filterTecnico, setFilterTecnico] = useState("");
  const [filterEstado, setFilterEstado] = useState("Todos");

  // Dropdown open states
  const [labOpen, setLabOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [tecOpen, setTecOpen] = useState(false);

  // Unique values for filter options
  const labs = Array.from(new Set(allEquipments.map(e => e.lab))).sort();
  const categorias = Array.from(new Set(allEquipments.map(e => e.categoria))).sort();
  const tecnicos = Array.from(new Set(allEquipments.map(e => e.tecnico))).sort();

  // Filtered equipments
  const filteredEquipments = allEquipments.filter(eq => {
    if (filterLab && eq.lab !== filterLab) return false;
    if (filterCategoria && eq.categoria !== filterCategoria) return false;
    if (filterTecnico && eq.tecnico !== filterTecnico) return false;
    if (filterEstado !== "Todos" && eq.estado !== filterEstado) return false;
    return true;
  });

  const closeAll = () => { setLabOpen(false); setCatOpen(false); setTecOpen(false); };

  // Mock data for charts
  const globalProgress = [
    { id: "gp1", name: "Ejecutado", value: 45, fill: "#28A745" },
    { id: "gp2", name: "Planeado", value: 55, fill: "#E2E8F0" },
  ];

  const progressByType = [
    { id: "pt1", name: "Mecánicos", uv: 80, fill: "#3B82F6" },
    { id: "pt2", name: "Eléctricos", uv: 50, fill: "#F59E0B" },
    { id: "pt3", name: "Ópticos", uv: 90, fill: "#8B5CF6" },
    { id: "pt4", name: "Térmicos", uv: 30, fill: "#EC4899" },
  ];

  const subgroups = [
    { id: "sg1", name: "Laboratorios H", uv: 65, fill: "#10B981" },
    { id: "sg2", name: "Biotecnología", uv: 40, fill: "#F43F5E" },
    { id: "sg3", name: "Civil y Suelos", uv: 85, fill: "#3B82F6" },
  ];

  const estadoOptions = ["Todos", "Planeado", "En Progreso", "Ejecutado", "Externo"];

  return (
    <div className="p-6 max-w-[1600px] mx-auto space-y-6" onClick={closeAll}>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center">
            Planificación Global
            <ManagementSystem />
          </h1>
          <p className="text-slate-500 text-sm mt-1">Avance de Mantenimientos por Laboratorio y Equipos</p>
        </div>
        <div className="flex gap-3">
          <Button variant="danger" className="gap-2 shrink-0 h-10 px-4">
            <AlertCircle className="w-4 h-4" />
            <span className="hidden sm:inline">Falla Rápida</span>
          </Button>
          <Link to="/wizard" className="inline-flex">
            <Button variant="primary" className="gap-2 shrink-0 h-10 px-5 bg-slate-900 hover:bg-slate-800">
              <Play className="w-4 h-4" />
              <span>Iniciar Ronda (Wizard)</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* Top Widgets */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-5 flex flex-col items-center justify-center relative">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2 self-start w-full text-left">Avance Global</h3>
          <div className="h-40 w-full relative">
            <ResponsiveContainer width="100%" height={160}>
              <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                <Pie data={globalProgress} cx="50%" cy="50%" innerRadius={45} outerRadius={60} paddingAngle={2} dataKey="value" nameKey="name" isAnimationActive={false}>
                  {globalProgress.map((entry) => (
                    <Cell key={entry.id} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
              <span className="text-2xl font-bold text-slate-800">45%</span>
              <span className="text-[10px] text-slate-400 font-medium uppercase">Completado</span>
            </div>
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Por Tipo de Equipo</h3>
          <div className="h-40 w-full">
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={progressByType} margin={{ top: 0, right: 0, left: -20, bottom: 0 }} layout="vertical">
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} width={80} />
                <Tooltip cursor={{ fill: "transparent" }} formatter={(value) => `${value}%`} />
                <Bar dataKey="uv" radius={[0, 4, 4, 0]} barSize={16} isAnimationActive={false}>
                  {progressByType.map((entry) => (
                    <Cell key={entry.id} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Avance de Subgrupos</h3>
          <div className="h-40 w-full">
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={subgroups} margin={{ top: 0, right: 0, left: -20, bottom: 0 }} layout="vertical">
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#64748b" }} width={90} />
                <Tooltip cursor={{ fill: "transparent" }} formatter={(value) => `${value}%`} />
                <Bar dataKey="uv" radius={[0, 4, 4, 0]} barSize={16} isAnimationActive={false}>
                  {subgroups.map((entry) => (
                    <Cell key={entry.id} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <LabProgress />

      {/* Main Table Area */}
      <Card className="flex flex-col overflow-visible">
        <div className="px-6 py-4 border-b border-gray-100 flex flex-col gap-4 bg-white rounded-t-xl">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-800">Cronograma de Intervenciones</h2>
            <div className="flex gap-2">
              <Badge variant="default" className="text-[10px]">Semana 12 - 16</Badge>
            </div>
          </div>

          {/* Filters Bar */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="flex items-center gap-2 text-sm text-slate-500 font-medium mr-2">
              <Filter className="w-4 h-4" /> Filtros:
            </div>

            {/* Laboratorio dropdown */}
            <div className="relative" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => { setLabOpen(!labOpen); setCatOpen(false); setTecOpen(false); }}
                className={`flex items-center gap-2 border px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${filterLab ? "bg-slate-800 text-white border-slate-800" : "bg-[#F8F9FA] hover:bg-slate-100 border-gray-200 text-slate-700"}`}
              >
                {filterLab || "Laboratorio"} <ChevronDown className="w-3.5 h-3.5 opacity-60" />
              </button>
              {labOpen && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-xl shadow-lg border border-gray-200 py-1 z-50">
                  <button className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 text-slate-500" onClick={() => { setFilterLab(""); setLabOpen(false); }}>Todos</button>
                  {labs.map(lab => (
                    <button key={lab} className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 ${filterLab === lab ? "font-bold text-slate-900" : "text-slate-700"}`} onClick={() => { setFilterLab(lab); setLabOpen(false); }}>{lab}</button>
                  ))}
                </div>
              )}
            </div>

            {/* Categoría dropdown */}
            <div className="relative" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => { setCatOpen(!catOpen); setLabOpen(false); setTecOpen(false); }}
                className={`flex items-center gap-2 border px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${filterCategoria ? "bg-slate-800 text-white border-slate-800" : "bg-[#F8F9FA] hover:bg-slate-100 border-gray-200 text-slate-700"}`}
              >
                {filterCategoria || "Categoría"} <ChevronDown className="w-3.5 h-3.5 opacity-60" />
              </button>
              {catOpen && (
                <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-lg border border-gray-200 py-1 z-50">
                  <button className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 text-slate-500" onClick={() => { setFilterCategoria(""); setCatOpen(false); }}>Todas</button>
                  {categorias.map(cat => (
                    <button key={cat} className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 ${filterCategoria === cat ? "font-bold text-slate-900" : "text-slate-700"}`} onClick={() => { setFilterCategoria(cat); setCatOpen(false); }}>{cat}</button>
                  ))}
                </div>
              )}
            </div>

            {/* Técnico dropdown */}
            <div className="relative" onClick={(e) => e.stopPropagation()}>
              <button
                onClick={() => { setTecOpen(!tecOpen); setLabOpen(false); setCatOpen(false); }}
                className={`flex items-center gap-2 border px-3 py-1.5 rounded-lg text-sm font-semibold transition-colors ${filterTecnico ? "bg-slate-800 text-white border-slate-800" : "bg-[#F8F9FA] hover:bg-slate-100 border-gray-200 text-slate-700"}`}
              >
                {filterTecnico || "Técnico"} <ChevronDown className="w-3.5 h-3.5 opacity-60" />
              </button>
              {tecOpen && (
                <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-lg border border-gray-200 py-1 z-50">
                  <button className="w-full text-left px-4 py-2 text-sm hover:bg-slate-50 text-slate-500" onClick={() => { setFilterTecnico(""); setTecOpen(false); }}>Todos</button>
                  {tecnicos.map(tec => (
                    <button key={tec} className={`w-full text-left px-4 py-2 text-sm hover:bg-slate-50 ${filterTecnico === tec ? "font-bold text-slate-900" : "text-slate-700"}`} onClick={() => { setFilterTecnico(tec); setTecOpen(false); }}>{tec}</button>
                  ))}
                </div>
              )}
            </div>

            {/* Clear filters */}
            {(filterLab || filterCategoria || filterTecnico || filterEstado !== "Todos") && (
              <button
                onClick={() => { setFilterLab(""); setFilterCategoria(""); setFilterTecnico(""); setFilterEstado("Todos"); }}
                className="text-xs font-semibold text-[#DC3545] hover:underline px-2"
              >
                Limpiar filtros
              </button>
            )}

            <div className="h-6 w-px bg-gray-200 mx-1"></div>

            {/* Estado chips */}
            <div className="flex bg-[#F8F9FA] rounded-lg p-0.5 border border-gray-200">
              {estadoOptions.map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterEstado(status)}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                    filterEstado === status ? "bg-white shadow-sm text-slate-800" : "text-slate-500 hover:text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Active filters summary */}
          {filteredEquipments.length !== allEquipments.length && (
            <p className="text-xs text-slate-500">
              Mostrando <strong>{filteredEquipments.length}</strong> de {allEquipments.length} equipos
            </p>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-[#F8F9FA] text-slate-500 uppercase font-semibold text-xs tracking-wider border-b-2 border-gray-200">
              <tr>
                <th className="px-6 py-4 font-semibold">Laboratorio</th>
                <th className="px-6 py-4 font-semibold">Equipo / Inv.</th>
                <th className="px-6 py-4 font-semibold">Falla Reportada</th>
                <th className="px-6 py-4 font-semibold">Servicio</th>
                <th className="px-6 py-4 font-semibold">Estado</th>
                <th className="px-6 py-4 font-semibold">S12</th>
                <th className="px-6 py-4 font-semibold">S13</th>
                <th className="px-6 py-4 font-semibold">S14</th>
                <th className="px-6 py-4 font-semibold text-center w-12"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {filteredEquipments.length === 0 ? (
                <tr>
                  <td colSpan={9} className="px-6 py-12 text-center text-slate-400 font-medium">
                    No hay equipos que coincidan con los filtros aplicados.
                  </td>
                </tr>
              ) : (
                filteredEquipments.map((eq) => (
                  <tr key={eq.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <span className="font-medium text-slate-700">{eq.lab}</span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => openKardex(eq.id)}
                        className="font-semibold text-[#3B82F6] hover:underline cursor-pointer text-left focus:outline-none"
                      >
                        {eq.nombre}
                      </button>
                      <p className="text-xs text-slate-400 mt-0.5">{eq.id}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-slate-600 truncate max-w-[180px] inline-block">{eq.falla}</span>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={eq.tipoServicio === "Interno" ? "info" : "default"}>
                        {eq.tipoServicio}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <Badge
                        variant={
                          eq.estado === "Ejecutado" ? "success" :
                          eq.estado === "En Progreso" ? "warning" :
                          eq.estado === "Planeado" ? "secondary" : "default"
                        }
                        className={
                          eq.estado === "Ejecutado" ? "bg-[#28A745]/10 text-[#28A745] border-[#28A745]/20" :
                          eq.estado === "En Progreso" ? "bg-[#FFC107]/10 text-yellow-800 border-[#FFC107]/30" :
                          "bg-slate-100 text-slate-600 border-slate-200"
                        }
                      >
                        {eq.estado}
                      </Badge>
                    </td>
                    {/* Gantt Columns */}
                    <td className="px-6 py-4">
                      {eq.estado === "Ejecutado" && <div className="h-6 bg-[#28A745]/20 border border-[#28A745]/40 rounded w-full relative group-hover:bg-[#28A745]/30 transition-colors"><span className="absolute inset-0 flex items-center justify-center text-[10px] text-[#28A745] font-bold">OK</span></div>}
                    </td>
                    <td className="px-6 py-4">
                      {eq.estado === "Planeado" && <div className="h-6 bg-[#FFC107]/20 border border-[#FFC107]/40 rounded w-full relative"><span className="absolute inset-0 flex items-center justify-center text-[10px] text-yellow-800 font-bold">Prev.</span></div>}
                      {eq.estado === "En Progreso" && <div className="h-6 bg-[#3B82F6]/20 border border-[#3B82F6]/40 rounded w-full relative"><span className="absolute inset-0 flex items-center justify-center text-[10px] text-blue-700 font-bold">En curso</span></div>}
                    </td>
                    <td className="px-6 py-4">
                      {eq.id === "INV-11202" && <div className="h-6 bg-slate-100 border border-slate-200 rounded w-full opacity-50"></div>}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button className="text-slate-400 hover:text-slate-700 focus:outline-none" onClick={() => openKardex(eq.id)}>
                        <MoreVertical className="w-5 h-5 mx-auto" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}