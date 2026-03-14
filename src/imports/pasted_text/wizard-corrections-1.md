Lo que sigue son CORRECCIONES Y ADICIONES sobre el Wizard ya diseñado.
No rediseñes nada que no esté mencionado. Mantén el Design System
original sin excepción (Inter/Roboto, #F8F9FA, badges semánticos,
tablas sin bordes verticales).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CONTEXTO: NUEVO ORDEN DEL STEPPER
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

El Stepper superior del Wizard ahora tiene 6 pasos en este orden exacto:

  1. L6 Verificación
  2. L7 Solicitud
  3. L8 Mantenimiento
  4. L3 Salida
  5. Kardex
  6. Desembolso

Actualiza el Stepper visual para reflejar estos 6 pasos. Los pasos
4, 5 y 6 son NUEVOS y deben añadirse al final. El estilo del Stepper
(numeración, líneas conectoras, estados activo/completado/pendiente)
debe mantenerse igual al existente.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CORRECCIÓN — PASO 1: L6 VERIFICACIÓN
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

El frame de L6 ya existe. Aplica los siguientes cambios:

▸ AÑADIR — Selector de Ambiente al inicio del paso
  Antes de mostrar la lista de equipos, la parte superior del paso
  debe tener un selector prominente:

    Laboratorio / Ambiente:  [ dropdown — selecciona de la BD  ▾ ]

  Hasta que no se seleccione un ambiente, la lista de equipos
  debe aparecer vacía con un mensaje:
    "Selecciona un laboratorio para ver sus equipos."
  Una vez seleccionado, la lista se puebla con los equipos de ese ambiente.

▸ MODIFICAR — Lista de equipos: estados de verificación
  Cada fila/tarjeta de equipo en la lista debe mostrar uno de estos
  tres estados como badge, ANTES de que el técnico interactúe:

    [ Sin verificar ]       → Badge gris neutro
    [ ✓ Todo bien ]         → Badge verde #28A745
    [ ⚠ N desperfectos ]   → Badge rojo #DC3545
                               donde N = número de checkboxes marcados
                               ej: "2 desperfectos encontrados"

  La lógica del badge es:
    • Sin verificar   → el equipo aún no fue procesado en esta gestión
    • Todo bien       → se completó la verificación y no se marcó
                        ningún checkbox de desperfecto
    • N desperfectos  → se completó la verificación y se marcaron
                        uno o más checkboxes de desperfecto;
                        ese equipo queda HABILITADO para las fases
                        siguientes del Wizard (L7, L8, etc.)
    • Los equipos "Sin verificar" o "Todo bien" aparecen deshabilitados
      para las fases siguientes (sin acceso al resto del Wizard)

▸ MODIFICAR — Interfaz de verificación por equipo
  Al hacer clic en un equipo "Sin verificar", se abre su interfaz
  de verificación detallada. Replica EXACTAMENTE el layout de las
  capturas adjuntas para esta interfaz (no interpretes libremente,
  usa las imágenes como referencia fiel).

  Lo único que debes respetar adicionalmente:
    • Si al menos 1 checkbox de desperfecto queda marcado al guardar,
      el badge del equipo en la lista cambia a "⚠ N desperfectos"
      y el equipo se marca como habilitado para fases siguientes.
    • Si ningún checkbox queda marcado al guardar,
      el badge cambia a "✓ Todo bien" y el equipo queda bloqueado
      para las fases siguientes.
    • Botón de guardado: "Guardar Verificación" alineado abajo a la derecha.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CORRECCIÓN — PASO 2: L7 SOLICITUD
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

El frame de L7 ya existe. Aplica los siguientes cambios:

▸ MODIFICAR — Lista de equipos: misma lógica de estados que L6
  La lista solo muestra los equipos que en L6 quedaron con
  "N desperfectos" (es decir, los habilitados).
  Cada equipo muestra su estado de solicitud como badge:

    [ Sin solicitud ]         → Badge gris neutro
    [ ✓ Solicitud enviada ]   → Badge azul #007BFF
    [ En revisión ]           → Badge amarillo #FFC107
    [ Aprobada ]              → Badge verde #28A745
    [ Rechazada ]             → Badge rojo #DC3545

▸ MANTENER — La interfaz de detalle de solicitud por equipo
  No modifiques el contenido del formulario de solicitud existente.
  Solo asegúrate de que:
    • El selector de ambiente del inicio sea consistente con el
      seleccionado en L6 (heredado, no editable en este paso).
    • El badge de estado se actualiza al guardar la solicitud.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
CORRECCIÓN — PASO 3: L8 MANTENIMIENTO
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

▸ MANTENER — Replica la captura adjunta de L8 con fidelidad total.
  No interpretes libremente. Usa la imagen como referencia exacta
  para el layout, campos y estructura de este paso.
  Solo asegúrate de que el Stepper superior refleje que este es
  el Paso 3 de 6.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
AÑADIR — PASO 4: L3 SALIDA
AÑADIR — PASO 5: KARDEX
(ya definidos en el prompt de corrección anterior — no modificar)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Solo actualiza el Stepper para que estos pasos aparezcan en las
posiciones 4 y 5 correctamente numerados.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
AÑADIR — PASO 6: DESEMBOLSO (frame nuevo)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Crea un frame nuevo para este paso, consistente con el estilo del Wizard.

▸ Cabecera del paso:
    Título: "Solicitud de Desembolso"
    Subtítulo: "Equipos con mantenimiento completado — Gestión 2025-I"
    Laboratorio heredado del selector inicial (no editable, badge)

▸ Cuerpo — Lista de equipos con mantenimiento completado:
  Solo aparecen los equipos cuyo estado en L8 es "Completado".
  Cada fila de la lista muestra:

    Código/Inv  |  Nombre del equipo  |  Tipo de servicio  |
    Costo Bs.   |  Ejecutor           |  Estado solicitud

  Ejemplo de fila real:
    Inv:34363  |  Fermentador Eléctrico INOX  |  Correctivo  |
    450 Bs.    |  PCS Proyectos               |  [ Sin solicitud ]

  Estado de la solicitud de desembolso como badge:
    [ Sin solicitud ]   → Badge gris
    [ ✓ Solicitado ]    → Badge azul #007BFF
    [ Pagado ]          → Badge verde #28A745

▸ Acciones por fila:
    Botón [ Hacer solicitud ] → abre un modal simple con:
      • Resumen del equipo y costo
      • Campo "Descripción del servicio" (prellenado, editable)
      • Campo "Número de factura / comprobante"
      • Botón [ Cancelar ] y [ ✓ Enviar Solicitud ]

▸ Pie del paso:
    Total general de desembolso a solicitar (suma de costos visibles)
    Botón principal: [ ✓ Finalizar Gestión del Laboratorio ]
    (este botón cierra el flujo del Wizard para ese laboratorio)

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
REGLAS GENERALES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Usa nombres reales en todos los ejemplos visuales, nunca Lorem Ipsum:
  Balanza Digital OHAUS Inv:39170 | Campana Extracción WILDA Inv:34745
  Fermentador Eléctrico INOX Inv:34363 | Horno PINZUAR INV-11202

- El ambiente/laboratorio seleccionado en el Paso 1 se hereda
  como contexto de solo lectura en todos los pasos siguientes.
  Mostrarlo siempre en la cabecera de cada paso como badge:
    [ Laboratorio: H-1 ]

- Todos los badges de estado deben ser componentes reutilizables
  de Figma, no elementos sueltos.

- Nuevos frames deben tener ancho 1440px con altura ajustada
  al contenido, igual que los frames existentes del Wizard.