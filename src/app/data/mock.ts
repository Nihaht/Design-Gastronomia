export interface Equipment {
  id: string;
  nombre: string;
  lab: string;
  falla: string;
  tipoServicio: string;
  estado: string; // "Planeado", "En Progreso", "Ejecutado", "Externo"
  categoria: string;
  tecnico: string;
}

export const allEquipments: Equipment[] = [
  // Civil
  { id: "INV-11202", nombre: "Horno PINZUAR", lab: "Civil", falla: "Falla termostato", tipoServicio: "Externo", estado: "Planeado", categoria: "Equipos de Calentamiento", tecnico: "Técnicos Industriales S.R.L." },
  { id: "INV-10900", nombre: "Prensa Ensayo Compresión", lab: "Civil", falla: "Fuga hidráulica", tipoServicio: "Externo", estado: "Ejecutado", categoria: "Equipos de Ensayo", tecnico: "PCS Proyectos" },
  { id: "INV-10901", nombre: "Tamizadora Eléctrica", lab: "Civil", falla: "Ninguna", tipoServicio: "Interno", estado: "Ejecutado", categoria: "Equipos de Ensayo", tecnico: "Ing. Carlos Mamani" },
  { id: "INV-10902", nombre: "Permeámetro de Cabeza Constante", lab: "Civil", falla: "Sello dañado", tipoServicio: "Interno", estado: "En Progreso", categoria: "Equipos de Ensayo", tecnico: "Ing. Carlos Mamani" },
  // H-1
  { id: "INV-39170", nombre: "Balanza Digital OHAUS", lab: "H-1", falla: "Ninguna", tipoServicio: "Interno", estado: "Ejecutado", categoria: "Equipos de Medición", tecnico: "Ing. Sara Pérez" },
  { id: "INV-34745", nombre: "Campana Extracción WILDA", lab: "H-1", falla: "Ruido en motor", tipoServicio: "Externo", estado: "Planeado", categoria: "Equipos de Ventilación", tecnico: "Técnicos Industriales S.R.L." },
  { id: "INV-88211", nombre: "Microscopio Binocular", lab: "H-1", falla: "Ninguna", tipoServicio: "Interno", estado: "Ejecutado", categoria: "Equipos de Observación", tecnico: "Ing. Sara Pérez" },
  { id: "INV-88300", nombre: "Centrífuga de Mesa", lab: "H-1", falla: "Vibración excesiva", tipoServicio: "Interno", estado: "En Progreso", categoria: "Equipos de Proceso", tecnico: "Ing. Roberto Quispe" },
  // Química
  { id: "INV-22105", nombre: "Espectrofotómetro UV-VIS", lab: "Química", falla: "Calibración", tipoServicio: "Interno", estado: "Planeado", categoria: "Equipos de Análisis", tecnico: "Ing. Ana Flores" },
  { id: "INV-22200", nombre: "pH-metro Digital", lab: "Química", falla: "Electrodo deteriorado", tipoServicio: "Interno", estado: "En Progreso", categoria: "Equipos de Análisis", tecnico: "Ing. Ana Flores" },
  { id: "INV-22301", nombre: "Agitador Magnético con Calefacción", lab: "Química", falla: "Ninguna", tipoServicio: "Interno", estado: "Ejecutado", categoria: "Equipos de Calentamiento", tecnico: "Ing. Carlos Mamani" },
  // Biotecnología
  { id: "INV-34363", nombre: "FERMENTADOR ELECTRICO INOX", lab: "Biotecnología", falla: "Fuga de presión", tipoServicio: "Externo", estado: "Ejecutado", categoria: "Equipos de Proceso", tecnico: "PCS Proyectos" },
  // Microbiología
  { id: "INV-55901", nombre: "Autoclave vertical 50L", lab: "Microbiología", falla: "Válvula seguridad", tipoServicio: "Externo", estado: "Planeado", categoria: "Equipos de Esterilización", tecnico: "Técnicos Industriales S.R.L." },
  // Electrónica
  { id: "INV-77101", nombre: "Osciloscopio Digital RIGOL", lab: "Electrónica", falla: "Pantalla parpadea", tipoServicio: "Externo", estado: "Planeado", categoria: "Equipos de Medición", tecnico: "ProTech Bolivia" },
  { id: "INV-77205", nombre: "Fuente de Alimentación DC", lab: "Electrónica", falla: "Ninguna", tipoServicio: "Interno", estado: "Ejecutado", categoria: "Equipos de Medición", tecnico: "Ing. Roberto Quispe" },
  { id: "INV-77310", nombre: "Multímetro de Banco FLUKE", lab: "Electrónica", falla: "Fusible quemado", tipoServicio: "Interno", estado: "En Progreso", categoria: "Equipos de Medición", tecnico: "Ing. Roberto Quispe" },
];

export const kardexHistory: Record<string, { fecha: string; accion: string; detalle: string; costo: string; tecnico: string }[]> = {
  "INV-34363": [
    { fecha: "15 Dic 2023", accion: "Mantenimiento Correctivo", detalle: "Retiro de grasas adheridas en la válvula principal. Limpieza general.", costo: "450", tecnico: "PCS PROYECTOS" },
    { fecha: "10 Ago 2023", accion: "Revisión Preventiva", detalle: "Chequeo de temperatura y hermeticidad de empaques.", costo: "120", tecnico: "Mantenimiento Interno (UMSA)" },
    { fecha: "05 Mar 2022", accion: "Instalación Inicial", detalle: "Puesta en marcha y calibración de fábrica.", costo: "0", tecnico: "Proveedor Equipos Lab S.A." },
  ],
  "INV-39170": [
    { fecha: "01 Feb 2024", accion: "Calibración", detalle: "Calibración con pesas patrón certificadas.", costo: "80", tecnico: "Mantenimiento Interno (UMSA)" },
    { fecha: "20 May 2023", accion: "Mantenimiento Preventivo", detalle: "Limpieza de platillo y sensores.", costo: "50", tecnico: "Mantenimiento Interno (UMSA)" },
  ],
  "INV-34745": [
    { fecha: "12 Nov 2023", accion: "Revisión Rápida", detalle: "Se reportó ruido, se lubricó eje central.", costo: "20", tecnico: "Mantenimiento Interno (UMSA)" },
  ],
  "INV-11202": [
    { fecha: "03 Ene 2024", accion: "Inspección Preventiva", detalle: "Revisión de termostato y resistencias calefactoras. Se detectó falla en termostato.", costo: "0", tecnico: "Mantenimiento Interno (UMSA)" },
  ],
  "INV-22105": [
    { fecha: "10 Mar 2024", accion: "Calibración", detalle: "Calibración con estándares NIST. Ajuste de longitud de onda.", costo: "200", tecnico: "Ing. Ana Flores" },
  ],
};