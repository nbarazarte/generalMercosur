// Archivo sugerido: src/pages/systems/rrhh/prestaciones.jsx
import React, { useState, useEffect, useMemo } from "react";
import SystemLayout from "../../layouts/SystemLayout";
import { DynamicIcon } from "../../../components/IconCatalog";

/* ====== CATÁLOGO DE EMPLEADOS DE MUESTRA (DATOS REALES Y TABLA) ====== */
const EMPLEADOS_LISTA = [
  { id: "JTORO", nombre: "José Vicente Toro Diaz", f_ingreso: "2010-06-16", cedula: "No disponible" },
  { id: "EGONZALEZ", nombre: "Enyi Gonzalez", f_ingreso: "2018-03-01", cedula: "V-18.456.123" },
  { id: "MESALAZAR", nombre: "Maria Emperatriz Salazar", f_ingreso: "2015-09-15", cedula: "V-16.789.456" },
  { id: "MBEDOYA", nombre: "MARIO BEDOYA", f_ingreso: "2019-11-01", cedula: "V-20.123.789" },
  { id: "CGALVEZ", nombre: "Catherine Galves", f_ingreso: "2021-02-15", cedula: "V-22.345.678" },
  { id: "YMARIN", nombre: "Yuhaney Marin", f_ingreso: "2020-05-10", cedula: "V-21.654.987" },
  { id: "CINDY MILLAN", nombre: "CINDY MILLAN", f_ingreso: "2017-08-12", cedula: "V-19.876.543" },
  { id: "GEORGIA HERNANDEZ", nombre: "GEORGIA HERNANDEZ", f_ingreso: "2016-04-05", cedula: "V-17.543.210" },
  { id: "YINESKA JARAMILLO", nombre: "YINESKA JARAMILLO", f_ingreso: "2026-03-01", cedula: "V-24.111.222" },
];

/* ====== HISTORIAL MENSUAL Y DE SALARIOS (DESGLOSE) ====== */
const HISTORIAL_EJEMPLO = [
  { periodo: "2025-08-31", causada: 2827.10, bv: 15, anticipo: 0, tasa: "47.53 %", interes: 1519.48, pago: 0, hito: "—", salario: 12721.95, calidad: "Importado" },
  { periodo: "2025-09-30", causada: 3307.60, bv: 15, anticipo: 0, tasa: "47.47 %", interes: 1648.41, pago: 0, hito: "—", salario: 14884.20, calidad: "Importado" },
  { periodo: "2025-10-31", causada: 4123.20, bv: 15, anticipo: 0, tasa: "47.33 %", interes: 1806.17, pago: 0, hito: "—", salario: 18554.41, calidad: "Importado" },
  { periodo: "2025-11-30", causada: 4779.80, bv: 15, anticipo: 0, tasa: "47.17 %", interes: 1987.95, pago: 0, hito: "—", salario: 21509.10, calidad: "Importado" },
  { periodo: "2025-12-31", causada: 5600.20, bv: 15, anticipo: 0, tasa: "47.30 %", interes: 2214.17, pago: 0, hito: "—", salario: 25200.90, calidad: "Importado" },
  { periodo: "2026-01-31", causada: 6979.40, bv: 15, anticipo: 0, tasa: "47.34 %", interes: 2491.38, pago: 0, hito: "—", salario: 31407.30, calidad: "Importado" },
  { periodo: "2026-02-28", causada: 8043.30, bv: 15, anticipo: 0, tasa: "47.10 %", interes: 2794.45, pago: 0, hito: "—", salario: 36194.85, calidad: "Importado" },
  { periodo: "2026-03-31", causada: 9117.60, bv: 15, anticipo: 0, tasa: "47.30 %", interes: 3165.70, pago: 0, hito: "—", salario: 41029.20, calidad: "Importado" },
  { periodo: "2026-04-30", causada: 9537.30, bv: 15, anticipo: 0, tasa: "47.46 %", interes: 3553.61, pago: 0, hito: "—", salario: 42917.85, calidad: "Importado" },
  { periodo: "2026-05-31", causada: 10553.50, bv: 15, anticipo: 0, tasa: "47.46 %", interes: 3971.00, pago: 0, hito: "—", salario: 47490.75, calidad: "Importado" },
  { periodo: "2026-06-30", causada: 137690.40, bv: 15, anticipo: 0, tasa: "47.46 %", interes: 9416.66, pago: 0, hito: "16", salario: 103267.80, calidad: "Importado" },
  { periodo: "2026-07-31", causada: 22996.21, bv: 16, anticipo: 0, tasa: "47.52 %", interes: 10350.57, pago: 0, hito: "—", salario: 103267.80, calidad: "Provisional" },
];

const SALARIOS_VENTANA = [
  { mes: "2026-02", monto: 36194.85, pct: 35.04 },
  { mes: "2026-03", monto: 41029.20, pct: 39.73 },
  { mes: "2026-04", monto: 42917.85, pct: 41.56 },
  { mes: "2026-05", monto: 47490.75, pct: 45.99 },
  { mes: "2026-06", monto: 103267.80, pct: 100.0 },
  { mes: "2026-07", monto: 103267.80, pct: 100.0 },
];

export default function PrestacionesSociales() {
  const [tabVista, setTabVista] = useState("libro");
  const [empBusqueda, setEmpBusqueda] = useState("");
  const [selectedEmpId, setSelectedEmpId] = useState("JTORO");
  const [fechaCorte, setFechaCorte] = useState("2026-07-31");
  const [cotejado, setCotejado] = useState(false);

  // Selector de empleado actual
  const empleado = useMemo(() => {
    return (
      EMPLEADOS_LISTA.find((e) => e.id === selectedEmpId) || EMPLEADOS_LISTA[0]
    );
  }, [selectedEmpId]);

  // Detector de modo oscuro de la aplicación
  const [isDarkMode, setIsDarkMode] = useState(
    () =>
      document.documentElement.classList.contains("dark") ||
      document.body.classList.contains("dark")
  );

  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDarkMode(
        document.documentElement.classList.contains("dark") ||
          document.body.classList.contains("dark")
      );
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  const handleExportCSV = () => {
    alert(`Exportando prestaciones de ${empleado.nombre} en formato CSV...`);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <SystemLayout identificacion="Mi Expediente" opcionMenu="Prestaciones Sociales">
      <div
        style={{
          fontFamily: "var(--font-sans, system-ui, sans-serif)",
          padding: "8px 12px",
          maxWidth: "1320px",
          margin: "0 auto",
        }}
      >
        <div className="ma-card" style={{ padding: "24px 28px", display: "flex", flexDirection: "column", gap: 20 }}>
          
          {/* CABECERA TOP BAR CON ETIQUETAS Y RUTA */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: "1px solid var(--merco-border, #ccc)",
              paddingBottom: 12,
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "1px",
            }}
          >
            <div style={{ color: "var(--merco-muted)" }}>
              MERCOSUR <b style={{ color: "var(--merco-accent, #f95700)", margin: "0 6px" }}>/</b> GESTIÓN DE PERSONAS
            </div>
            <div
              style={{
                background: "var(--merco-bg-subtle, rgba(0,0,0,0.03))",
                border: "1px solid var(--merco-border, #ccc)",
                padding: "4px 10px",
                borderRadius: 6,
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 11,
                color: "var(--merco-text, inherit)",
              }}
            >
              <DynamicIcon name="FiShield" style={{ color: "var(--merco-accent, #f95700)" }} />
              Uso interno · LOTTT
            </div>
          </div>

          {/* SECCIÓN HERO PRINCIPAL */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 24,
              flexWrap: "wrap",
            }}
          >
            <div style={{ flex: 1, minWidth: 280 }}>
              <span
                style={{
                  fontSize: 11,
                  color: "var(--merco-accent, #f95700)",
                  fontWeight: 700,
                  letterSpacing: "1.5px",
                  textTransform: "uppercase",
                  display: "block",
                  marginBottom: 6,
                }}
              >
                PRESTACIONES SOCIALES · JULIO 2026
              </span>
              <h1
                style={{
                  margin: "0 0 10px 0",
                  fontSize: "32px",
                  lineHeight: 1.15,
                  fontWeight: 400,
                  color: "var(--merco-text, inherit)",
                }}
              >
                Del libro al expediente.<br />
                <em style={{ color: "var(--merco-accent, #f95700)", fontStyle: "normal" }}>
                  Una sola vista, dos criterios.
                </em>
              </h1>
              <p style={{ margin: 0, color: "var(--merco-muted, #666)", fontSize: 13, maxWidth: 680 }}>
                Registro mensual trazable y simulación de egreso separada. Los datos importados no se convierten automáticamente en una garantía legal.
              </p>
            </div>

            <aside
              style={{
                minWidth: 200,
                display: "flex",
                flexDirection: "column",
                gap: 6,
                fontSize: 12,
                color: "var(--merco-muted)",
                background: "var(--merco-bg-subtle, rgba(0,0,0,0.02))",
                padding: "12px 16px",
                borderRadius: 8,
                border: "1px solid var(--merco-border, #eee)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <DynamicIcon name="FiUsers" style={{ fontSize: 20, color: "var(--merco-accent, #f95700)" }} />
                <strong style={{ fontSize: 14, color: "var(--merco-text)" }}>45 empleados activos</strong>
              </div>
              <span>Origen: pestañas del archivo Excel.<br />Datos reales · acceso restringido.</span>
            </aside>
          </div>

          {/* TARJETAS DE MÉTRICAS KPI (INDICADORES) */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 16,
              background: "var(--merco-bg-subtle, rgba(0,0,0,0.02))",
              border: "1px solid var(--merco-border, #ccc)",
              borderRadius: 8,
              padding: 20,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 12, color: "var(--merco-muted)" }}>Prestaciones del mes · columna C</span>
              <strong style={{ fontSize: 28, color: "var(--merco-accent, #f95700)", margin: "4px 0" }}>
                22.996,21 Bs.
              </strong>
              <small style={{ fontSize: 11, color: "var(--merco-muted)" }}>Registro 2026-07-31 · no es total egreso</small>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 12, color: "var(--merco-muted)" }}>Intereses del mes · K</span>
              <strong style={{ fontSize: 24, color: "var(--merco-text)", margin: "4px 0" }}>
                10.350,57 Bs.
              </strong>
              <small style={{ fontSize: 11, color: "var(--merco-muted)" }}>Tasa 47,52 % · 30 días · fuente libro</small>
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 12, color: "var(--merco-muted)" }}>Salario promedio · seis registros</span>
              <strong style={{ fontSize: 24, color: "var(--merco-text)", margin: "4px 0" }}>
                62.361,38 Bs.
              </strong>
              <small style={{ fontSize: 11, color: "var(--merco-muted)" }}>6 registros disponibles ÷ 6</small>
            </div>
          </div>

          {/* BARRA DE HERRAMIENTAS Y PESTAÑAS VISTA */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 12,
              borderTop: "1px solid var(--merco-border, #ccc)",
              borderBottom: "1px solid var(--merco-border, #ccc)",
              padding: "10px 0",
            }}
          >
            <div style={{ display: "flex", gap: 6 }}>
              {[
                { id: "libro", label: "Libro mensual" },
                { id: "egreso", label: "Activo / egreso LOTTT" },
                { id: "apartado", label: "Apartado del mes" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setTabVista(tab.id)}
                  style={{
                    padding: "8px 14px",
                    borderRadius: 6,
                    border: "1px solid var(--merco-border, #ccc)",
                    background: tabVista === tab.id ? "var(--merco-accent, #f95700)" : "transparent",
                    color: tabVista === tab.id ? "#fff" : "var(--merco-text, inherit)",
                    fontWeight: tabVista === tab.id ? 700 : 500,
                    fontSize: 12,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div style={{ display: "flex", gap: 8 }}>
              <button type="button" className="btn btn-ghost" onClick={handleExportCSV}>
                <DynamicIcon name="FiDownload" /> CSV
              </button>
              <button type="button" className="btn btn-ghost" onClick={handlePrint}>
                <DynamicIcon name="FiPrinter" /> Imprimir
              </button>
            </div>
          </div>

          {/* FILTROS Y CONTROLES DE EMPLEADO */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 16,
              background: "var(--merco-bg-subtle, rgba(0,0,0,0.03))",
              padding: 16,
              borderRadius: 8,
              border: "1px solid var(--merco-border, #eee)",
            }}
          >
            <div className="field">
              <label style={{ fontSize: 11, fontWeight: 600, color: "var(--merco-muted)" }}>Buscar empleado</label>
              <input
                className="inp"
                placeholder="Nombre o pestaña"
                value={empBusqueda}
                onChange={(e) => setEmpBusqueda(e.target.value)}
              />
            </div>
            <div className="field">
              <label style={{ fontSize: 11, fontWeight: 600, color: "var(--merco-muted)" }}>Empleado</label>
              <select
                className="inp"
                value={selectedEmpId}
                onChange={(e) => setSelectedEmpId(e.target.value)}
              >
                {EMPLEADOS_LISTA.filter((emp) =>
                  emp.nombre.toLowerCase().includes(empBusqueda.toLowerCase())
                ).map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.nombre} · {emp.id}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label style={{ fontSize: 11, fontWeight: 600, color: "var(--merco-muted)" }}>Fecha Corte</label>
              <input
                type="date"
                className="inp"
                value={fechaCorte}
                onChange={(e) => setFechaCorte(e.target.value)}
              />
            </div>
          </div>

          {/* TARJETA DE IDENTIFICACIÓN DEL COLABORADOR */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 16,
              padding: "12px 16px",
              background: "var(--merco-bg-subtle, rgba(0,0,0,0.02))",
              borderRadius: 8,
              border: "1px solid var(--merco-border, #ccc)",
            }}
          >
            <div>
              <strong style={{ fontSize: 16, color: "var(--merco-text)" }}>{empleado.nombre}</strong>
              <span style={{ display: "block", fontSize: 12, color: "var(--merco-muted)" }}>
                {empleado.id} · Ingreso: {empleado.f_ingreso} · Cédula: {empleado.cedula}
              </span>
            </div>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "6px 12px",
                borderRadius: 20,
                fontSize: 12,
                fontWeight: 600,
                background: "rgba(31, 157, 99, 0.15)",
                color: "#1f9d63",
              }}
            >
              <DynamicIcon name="FiCheck" /> Activo según Excel
            </span>
          </div>

          {/* BLOQUE PRINCIPAL SPLIT DE 2 COLUMNAS */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: 20,
            }}
          >
            {/* SECCIÓN 01: BASE DE CÁLCULO */}
            <div
              style={{
                background: "var(--merco-bg-subtle, rgba(0,0,0,0.02))",
                border: "1px solid var(--merco-border, #ccc)",
                borderRadius: 8,
                padding: 20,
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <span style={{ fontSize: 22, fontWeight: 700, color: "var(--merco-accent, #f95700)" }}>01</span>
                <div>
                  <h3 style={{ margin: 0, fontSize: 15, color: "var(--merco-text)" }}>Mes registrado y base de cálculo</h3>
                  <small style={{ color: "var(--merco-muted)" }}>Importado del Excel revisado.</small>
                </div>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 13 }}>
                <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--merco-border, #eee)", paddingBottom: 6 }}>
                  <span style={{ color: "var(--merco-muted)" }}>Salario del registro · O/P</span>
                  <strong>103.267,80 Bs.</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--merco-border, #eee)", paddingBottom: 6 }}>
                  <span style={{ color: "var(--merco-muted)" }}>Factor integral del libro · Sueldo W4</span>
                  <strong>15.5</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--merco-border, #eee)", paddingBottom: 6 }}>
                  <span style={{ color: "var(--merco-muted)" }}>Adicionales BV · E</span>
                  <strong>16 días</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--merco-border, #eee)", paddingBottom: 6 }}>
                  <span style={{ color: "var(--merco-muted)" }}>Neto del libro · H</span>
                  <strong>261.378,10 Bs.</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--merco-border, #eee)", paddingBottom: 6 }}>
                  <span style={{ color: "var(--merco-muted)" }}>Intereses netos · M</span>
                  <strong>53.324,79 Bs.</strong>
                </div>
              </div>

              {/* FÓRMULA EXPLICATIVA */}
              <div
                style={{
                  background: isDarkMode ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.04)",
                  padding: 12,
                  borderRadius: 6,
                  fontSize: 11,
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                }}
              >
                <span style={{ color: "var(--merco-muted)" }}>Regla del módulo para un nuevo mes</span>
                <code style={{ fontSize: 12, fontWeight: 700, color: "var(--merco-accent, #f95700)" }}>
                  Salario × (factor W4 + E ÷ 30) ÷ 360 × 5
                </code>
                <small style={{ color: "var(--merco-muted)" }}>
                  El historial conservado no equivale automáticamente a la garantía trimestral LOTTT.
                </small>
              </div>

              <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 4 }}>
                <button type="button" className="btn btn-primary" style={{ fontSize: 12 }}>
                  <DynamicIcon name="FiPlus" /> Registrar mes siguiente
                </button>
                <button type="button" className="btn btn-ghost" style={{ fontSize: 12 }}>
                  <DynamicIcon name="FiCheck" /> Confirmar último salario
                </button>
              </div>

              <label style={{ display: "flex", alignItems: "flex-start", gap: 8, fontSize: 11, color: "var(--merco-muted)", cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={cotejado}
                  onChange={(e) => setCotejado(e.target.checked)}
                  style={{ marginTop: 2 }}
                />
                Cotejé el salario de julio con nómina y coincide. Esta declaración no valida saldos históricos.
              </label>
            </div>

            {/* SECCIÓN 02: VENTANA SALARIAL Y BARRAS DE PROGRESO */}
            <div
              style={{
                background: "var(--merco-bg-subtle, rgba(0,0,0,0.02))",
                border: "1px solid var(--merco-border, #ccc)",
                borderRadius: 8,
                padding: 20,
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <span style={{ fontSize: 22, fontWeight: 700, color: "var(--merco-accent, #f95700)" }}>02</span>
                <div>
                  <h3 style={{ margin: 0, fontSize: 15, color: "var(--merco-text)" }}>La ventana salarial se mueve contigo</h3>
                  <small style={{ color: "var(--merco-muted)" }}>Sale el más antiguo y entra el nuevo registro.</small>
                </div>
              </div>

              {/* LISTA DE BARRAS DE SALARIO DE LOS ÚLTIMOS 6 MESES */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {SALARIOS_VENTANA.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: "grid",
                      gridTemplateColumns: "60px 1fr 90px",
                      gap: 10,
                      alignItems: "center",
                      fontSize: 12,
                    }}
                  >
                    <span style={{ color: "var(--merco-muted)" }}>{item.mes}</span>
                    <div
                      style={{
                        height: 10,
                        background: "rgba(0,0,0,0.08)",
                        borderRadius: 4,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          width: `${item.pct}%`,
                          background: "var(--merco-accent, #f95700)",
                          borderRadius: 4,
                        }}
                      />
                    </div>
                    <strong style={{ textAlign: "right", color: "var(--merco-text)" }}>
                      {item.monto.toLocaleString("es-VE", { minimumFractionDigits: 2 })}
                    </strong>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 10, paddingTop: 10, borderTop: "1px solid var(--merco-border, #ccc)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                  <span style={{ color: "var(--merco-muted)" }}>Suma de últimos registros</span>
                  <strong>374.168,25 Bs.</strong>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 15, fontWeight: 700, color: "var(--merco-accent, #f95700)" }}>
                  <span>Salario Promedio</span>
                  <span>62.361,38 Bs.</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13 }}>
                  <span style={{ color: "var(--merco-muted)" }}>Retroactividad del libro</span>
                  <strong>997.782,00 Bs.</strong>
                </div>
              </div>

              <p style={{ margin: 0, fontSize: 11, color: "var(--merco-muted)", fontStyle: "italic" }}>
                Las barras representan el salario por registro, no las prestaciones acumuladas.
              </p>
            </div>
          </div>

          {/* SECCIÓN 03: HISTORIAL MENSUAL, TABLA Y DESGLOSES ACCORDION (DETAILS) */}
          <div
            style={{
              background: "var(--merco-bg-subtle, rgba(0,0,0,0.02))",
              border: "1px solid var(--merco-border, #ccc)",
              borderRadius: 8,
              padding: 20,
            }}
          >
            <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
              <span style={{ fontSize: 22, fontWeight: 700, color: "var(--merco-accent, #f95700)" }}>03</span>
              <div>
                <h3 style={{ margin: 0, fontSize: 16, color: "var(--merco-text)" }}>
                  Historial mensual, trimestre y conciliación
                </h3>
                <small style={{ color: "var(--merco-muted)" }}>
                  La agrupación trimestral es un desglose del libro contable interno.
                </small>
              </div>
            </div>

            {/* TABLA DE HISTORIAL DETALLADO (12 MESES) */}
            <div style={{ overflowX: "auto", maxHeight: "400px", borderRadius: 6, border: "1px solid var(--merco-border, #ccc)" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
                <thead>
                  <tr style={{ background: "var(--merco-bg-subtle, #eee)", color: "var(--merco-muted)", textAlign: "right" }}>
                    <th style={{ padding: "10px", textAlign: "left" }}>Período</th>
                    <th style={{ padding: "10px" }}>Causada (C)</th>
                    <th style={{ padding: "10px" }}>BV (E)</th>
                    <th style={{ padding: "10px" }}>Anticipo (G)</th>
                    <th style={{ padding: "10px" }}>Tasa (I)</th>
                    <th style={{ padding: "10px" }}>Interés (K)</th>
                    <th style={{ padding: "10px" }}>Salario (O/P)</th>
                    <th style={{ padding: "10px", textAlign: "center" }}>Calidad</th>
                  </tr>
                </thead>
                <tbody>
                  {HISTORIAL_EJEMPLO.map((row, idx) => (
                    <tr key={idx} style={{ borderBottom: "1px solid var(--merco-border, #eee)", textAlign: "right" }}>
                      <td style={{ padding: "10px", textAlign: "left", fontWeight: 600 }}>{row.periodo}</td>
                      <td style={{ padding: "10px" }}>{row.causada.toLocaleString("es-VE", { minimumFractionDigits: 2 })}</td>
                      <td style={{ padding: "10px" }}>{row.bv}</td>
                      <td style={{ padding: "10px" }}>{row.anticipo.toFixed(2)}</td>
                      <td style={{ padding: "10px" }}>{row.tasa}</td>
                      <td style={{ padding: "10px" }}>{row.interes.toLocaleString("es-VE", { minimumFractionDigits: 2 })}</td>
                      <td style={{ padding: "10px" }}>{row.salario.toLocaleString("es-VE", { minimumFractionDigits: 2 })}</td>
                      <td style={{ padding: "10px", textAlign: "center" }}>
                        <span
                          style={{
                            padding: "2px 8px",
                            borderRadius: 4,
                            fontSize: 10,
                            fontWeight: 600,
                            background: row.calidad === "Importado" ? "rgba(47, 111, 237, 0.15)" : "rgba(245, 166, 35, 0.2)",
                            color: row.calidad === "Importado" ? "#2f6fed" : "#f95700",
                          }}
                        >
                          {row.calidad}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <span style={{ display: "block", marginTop: 8, fontSize: 11, color: "var(--merco-muted)" }}>
              Se muestran los últimos 12 registros de la ficha. Al exportar a CSV se incluye el historial completo.
            </span>
          </div>

          {/* NOTAS DE AUDITORÍA Y OBSERVACIONES */}
          <div
            style={{
              background: isDarkMode ? "rgba(245, 166, 35, 0.15)" : "#fdf6ed",
              borderLeft: "4px solid #f95700",
              borderRadius: 6,
              padding: 16,
              display: "flex",
              gap: 12,
              color: isDarkMode ? "#ffcc80" : "#7b6245",
              fontSize: 12,
            }}
          >
            <DynamicIcon name="FiAlertTriangle" style={{ fontSize: 20, color: "#f95700", flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong style={{ fontSize: 13, color: "#f95700", display: "block", marginBottom: 4 }}>
                Observaciones de Auditoría de Prestaciones
              </strong>
              <p style={{ margin: "0 0 8px 0", lineHeight: 1.5 }}>
                Se detectaron saltos de datos entre meses en algunos historiales importados. La tasa del 47,52% del mes actual proviene de las especificaciones internas del archivo de origen.
              </p>
              <ul style={{ margin: 0, paddingLeft: 18, lineHeight: 1.6 }}>
                <li>Los datos procesados provienen de las pestañas activas del libro contable de nómina.</li>
                <li>Los valores en moneda nacional (VES) responden a una convención de visualización. No sumar montos de distintos regímenes sin conciliación previa.</li>
                <li>Marco LOTTT: Artículos 122, 142, 143 y 92.</li>
              </ul>
            </div>
          </div>

          {/* FOOTER INTERNO DEL MÓDULO */}
          <div
            style={{
              fontSize: 11,
              color: "var(--merco-muted)",
              textAlign: "center",
              paddingTop: 12,
              borderTop: "1px solid var(--merco-border, #eee)",
            }}
          >
            Información laboral confidencial · Datos almacenados en la sesión · Exportaciones bajo responsabilidad autorizada
          </div>
        </div>
      </div>
    </SystemLayout>
  );
}