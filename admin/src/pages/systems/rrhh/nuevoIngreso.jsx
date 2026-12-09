import SystemLayout from "../../layouts/SystemLayout";
import { DynamicIcon } from "../../../components/IconCatalog";
import { useNuevoIngreso } from "./hooks/useNuevoIngreso";

/* ====== PESTAÑAS CONFIGURADAS ====== */
const TABS = [
  { id: "identificacion", label: "Identificación", icon: "FiUser" },
  { id: "estudios", label: "Estudios", icon: "FiBookOpen" },
  { id: "cargas_familiares", label: "Cargas Familiares", icon: "FiUsers" },
  { id: "documentos", label: "Doc. Legales & Soportes", icon: "FiFileText" },
];

export default function NuevoIngreso() {
  const {
    activeTab,
    setActiveTab,
    isDarkMode,
    form,
    errors,
    adjuntos,
    alertas,
    handleChange,
    handleAddEstudio,
    handleRemoveEstudio,
    handleEstudioChange,
    handleAddCargaFamiliar,
    handleRemoveCargaFamiliar,
    handleCargaFamiliarChange,
    handleFileUpload,
    handleFileRemove,
    handleSubmit,
    handleValidarFNacimiento,
    handleValidarTelefono,
  } = useNuevoIngreso();

  return (
    <SystemLayout identificacion="Mi Expediente" opcionMenu="Nuevo Ingreso">
      <div
        style={{
          fontFamily: "var(--font-sans, system-ui, sans-serif)",
          padding: "8px 12px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <div className="ma-card" style={{ padding: 0, overflow: "hidden" }}>

          {/* BARRA DE PESTAÑAS */}
          <div
            style={{
              display: "flex",
              borderBottom: "1px solid var(--merco-border, #ccc)",
              background: "var(--merco-bg-subtle, rgba(0, 0, 0, 0.03))",
              padding: "0 16px",
              overflowX: "auto",
            }}
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "14px 20px",
                    border: "none",
                    background: "none",
                    borderBottom: isActive
                      ? "3px solid var(--merco-accent, #f95700)"
                      : "3px solid transparent",
                    color: isActive
                      ? "var(--merco-accent, #f95700)"
                      : "var(--merco-muted, inherit)",
                    fontWeight: isActive ? 700 : 500,
                    fontSize: 14,
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    transition: "all 0.2s ease",
                  }}
                >
                  <DynamicIcon name={tab.icon} style={{ fontSize: 16 }} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* CUERPO DEL FORMULARIO */}
          <form onSubmit={handleSubmit} style={{ padding: "24px" }}>
            {/* ALERTAS */}
            {alertas.length > 0 && (
              <div
                style={{
                  background: isDarkMode
                    ? "rgba(245, 166, 35, 0.2)"
                    : "rgba(245, 166, 35, 0.15)",
                  borderLeft: "4px solid #f95700",
                  padding: "12px 16px",
                  borderRadius: 6,
                  color: isDarkMode ? "#ffcc80" : "#8A5A00",
                  marginBottom: 20,
                }}
              >
                <h4
                  style={{
                    margin: "0 0 4px 0",
                    fontSize: 13,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    color: "#f95700",
                  }}
                >
                  <DynamicIcon name="FiAlertTriangle" /> Atención Requerida
                </h4>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12 }}>
                  {alertas.map((al, idx) => (
                    <li key={idx}>{al}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* TAB 1: IDENTIFICACIÓN (DATOS PERSONALES) */}
            {activeTab === "identificacion" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
                <h3
                  style={{
                    margin: 0,
                    fontSize: 16,
                    borderBottom: "1px solid var(--merco-border, #eee)",
                    paddingBottom: 8,
                    color: "var(--merco-text, inherit)",
                  }}
                >
                  Datos Personales
                </h3>

                {/* FILA 1: CÉDULA, NOMBRE, APELLIDO, FECHA NACIMIENTO */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: 16,
                  }}
                >
                  <div className="field">
                    <label>Cédula *</label>
                    <input className="inp" id="cedula" value={form.cedula} onChange={handleChange} placeholder="V-00.000.000" />
                    {errors.cedula && <span style={{ color: "var(--merco-danger, red)", fontSize: 12 }}>{errors.cedula}</span>}
                  </div>
                  <div className="field">
                    <label>Nombre *</label>
                    <input className="inp" id="nombre" value={form.nombre} onChange={handleChange} placeholder="Nombres" />
                    {errors.nombre && <span style={{ color: "var(--merco-danger, red)", fontSize: 12 }}>{errors.nombre}</span>}
                  </div>
                  <div className="field">
                    <label>Apellido *</label>
                    <input className="inp" id="apellido" value={form.apellido} onChange={handleChange} placeholder="Apellidos" />
                    {errors.apellido && <span style={{ color: "var(--merco-danger, red)", fontSize: 12 }}>{errors.apellido}</span>}
                  </div>
                  <div className="field">
                    <label>Fecha Nacimiento *</label>
                    <input type="date" className="inp" id="f_nacimiento" value={form.f_nacimiento} onChange={(e) => {
                      handleChange(e);
                      handleValidarFNacimiento(e.target.value);
                    }} />
                    {errors.f_nacimiento && <span style={{ color: "var(--merco-danger, red)", fontSize: 12 }}>{errors.f_nacimiento}</span>}
                  </div>
                </div>

                {/* FILA 2: GÉNERO, CORREO INSTITUCIONAL, CORREO PERSONAL, TLF CELULAR */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: 16,
                  }}
                >
                  <div className="field">
                    <label>Género *</label>
                    <select className="inp" id="genero" value={form.genero} onChange={handleChange}>
                      <option value="">Seleccionar</option>
                      <option value="Masculino">Masculino</option>
                      <option value="Femenino">Femenino</option>
                      <option value="Otro">Otro</option>
                    </select>
                    {errors.genero && <span style={{ color: "var(--merco-danger, red)", fontSize: 12 }}>{errors.genero}</span>}
                  </div>
                  <div className="field">
                    <label>Correo *</label>
                    <input type="email" className="inp" id="correo" value={form.correo} onChange={handleChange} placeholder="ejemplo@correo.com" />
                    {errors.correo && <span style={{ color: "var(--merco-danger, red)", fontSize: 12 }}>{errors.correo}</span>}
                  </div>
                  <div className="field">
                    <label>Correo Personal *</label>
                    <input type="email" className="inp" id="correoPersonal" value={form.correoPersonal} onChange={handleChange} placeholder="ejemplo@correoPersonal.com" />
                    {errors.correoPersonal && <span style={{ color: "var(--merco-danger, red)", fontSize: 12 }}>{errors.correoPersonal}</span>}
                  </div>
                  <div className="field">
                    <label>Tlf Celular *</label>
                    <input className="inp" id="tlf_celular" value={form.tlf_celular} onChange={(e) => {
                      handleChange(e);
                      handleValidarTelefono(e.target.value);
                    }} placeholder="0412-0000000" />
                    {errors.tlf_celular && <span style={{ color: "var(--merco-danger, red)", fontSize: 12 }}>{errors.tlf_celular}</span>}
                  </div>
                </div>

                {/* FILA 3: TLF CONTACTO Y DIRECCIÓN HABITACIÓN */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 3fr",
                    gap: 16,
                  }}
                >
                  <div className="field">
                    <label>Tlf Contacto</label>
                    <input className="inp" id="tlf_contacto" value={form.tlf_contacto} onChange={handleChange} placeholder="0212-0000000" />
                  </div>
                  <div className="field">
                    <label>Dirección Habitación *</label>
                    <input className="inp" id="direccion" value={form.direccion} onChange={handleChange} placeholder="Dirección completa" />
                    {errors.direccion && <span style={{ color: "var(--merco-danger, red)", fontSize: 12 }}>{errors.direccion}</span>}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: ESTUDIOS (INFORMACIÓN ACADÉMICA DINÁMICA) */}
            {activeTab === "estudios" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h3
                    style={{
                      margin: 0,
                      fontSize: 16,
                      color: "var(--merco-text, inherit)",
                    }}
                  >
                    Información Académica
                  </h3>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={handleAddEstudio}
                    style={{ display: "flex", alignItems: "center", gap: 6 }}
                  >
                    <DynamicIcon name="FiPlus" /> Agregar Estudio
                  </button>
                </div>

                {form.estudios.length === 0 ? (
                  <p style={{ fontSize: 13, color: "var(--merco-muted, #888)", fontStyle: "italic", margin: 0 }}>
                    No se han registrado estudios. Haga clic en "+ Agregar Estudio" para registrar un título o curso.
                  </p>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {form.estudios.map((estudio, index) => (
                      <div
                        key={index}
                        style={{
                          background: "var(--merco-bg-subtle, rgba(0, 0, 0, 0.03))",
                          padding: 16,
                          borderRadius: 8,
                          border: "1px solid var(--merco-border, #ccc)",
                          color: "var(--merco-text, inherit)",
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                          <h5 style={{ margin: 0, color: "var(--merco-accent, #f95700)" }}>
                            Estudio Nº {index + 1}
                          </h5>
                          <button
                            type="button"
                            className="btn-icon"
                            style={{ color: "var(--merco-danger, #d1435b)", background: "none", border: "none", cursor: "pointer" }}
                            onClick={() => handleRemoveEstudio(index)}
                          >
                            ✕ Eliminar
                          </button>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
                          <div className="field">
                            <label>Universidad / Institución</label>
                            <input
                              className="inp"
                              value={estudio.universidad}
                              onChange={(e) => handleEstudioChange(index, "universidad", e.target.value)}
                              placeholder="Ej: UCV, UCAB, etc."
                            />
                          </div>
                          <div className="field">
                            <label>Título Obtenido / Carrera</label>
                            <input
                              className="inp"
                              value={estudio.titulo_obtenido}
                              onChange={(e) => handleEstudioChange(index, "titulo_obtenido", e.target.value)}
                              placeholder="Ej: Ing. en Informática"
                            />
                          </div>
                          <div className="field">
                            <label>Estado</label>
                            <select
                              className="inp"
                              value={estudio.estado}
                              onChange={(e) => handleEstudioChange(index, "estado", e.target.value)}
                            >
                              <option value="Culminado">Culminado</option>
                              <option value="En curso">En curso</option>
                              <option value="Inconcluso">Inconcluso</option>
                            </select>
                          </div>
                          <div className="field">
                            <label>Horario (opcional)</label>
                            <input
                              className="inp"
                              value={estudio.horario}
                              onChange={(e) => handleEstudioChange(index, "horario", e.target.value)}
                              placeholder="Ej: Mañana / Noche"
                            />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: CARGAS FAMILIARES */}
            {activeTab === "cargas_familiares" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h3
                    style={{
                      margin: 0,
                      fontSize: 16,
                      color: "var(--merco-text, inherit)",
                    }}
                  >
                    Cargas Familiares
                  </h3>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={handleAddCargaFamiliar}
                    style={{ display: "flex", alignItems: "center", gap: 6 }}
                  >
                    <DynamicIcon name="FiPlus" /> Agregar Familiar
                  </button>
                </div>

                {form.cargas_familiares.length === 0 ? (
                  <p style={{ fontSize: 13, color: "var(--merco-muted, #888)", fontStyle: "italic", margin: 0 }}>
                    No se han registrado cargas familiares. Haga clic en "+ Agregar Familiar" para registrar una.
                  </p>
                ) : (
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {form.cargas_familiares.map((familiar, index) => (
                      <div
                        key={index}
                        style={{
                          background: "var(--merco-bg-subtle, rgba(0, 0, 0, 0.03))",
                          padding: 16,
                          borderRadius: 8,
                          border: "1px solid var(--merco-border, #ccc)",
                          color: "var(--merco-text, inherit)",
                        }}
                      >
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                          <h5 style={{ margin: 0, color: "var(--merco-accent, #f95700)" }}>
                            Familiar Nº {index + 1}
                          </h5>
                          <button
                            type="button"
                            className="btn-icon"
                            style={{ color: "var(--merco-danger, #d1435b)", background: "none", border: "none", cursor: "pointer" }}
                            onClick={() => handleRemoveCargaFamiliar(index)}
                          >
                            ✕ Eliminar
                          </button>
                        </div>
                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 12 }}>
                          <div className="field">
                            <label>Nombre</label>
                            <input
                              className="inp"
                              value={familiar.nombre}
                              onChange={(e) => handleCargaFamiliarChange(index, "nombre", e.target.value)}
                            />
                          </div>
                          <div className="field">
                            <label>Apellido</label>
                            <input
                              className="inp"
                              value={familiar.apellido}
                              onChange={(e) => handleCargaFamiliarChange(index, "apellido", e.target.value)}
                            />
                          </div>
                          <div className="field">
                            <label>Cédula</label>
                            <input
                              className="inp"
                              value={familiar.cedula}
                              onChange={(e) => handleCargaFamiliarChange(index, "cedula", e.target.value)}
                              placeholder="V-00.000.000"
                            />
                          </div>
                          <div className="field">
                            <label>Fecha Nacimiento</label>
                            <input
                              type="date"
                              className="inp"
                              value={familiar.f_nacimiento}
                              onChange={(e) => handleCargaFamiliarChange(index, "f_nacimiento", e.target.value)}
                            />
                          </div>
                          <div className="field">
                            <label>Parentesco</label>
                            <select
                              className="inp"
                              value={familiar.parentesco}
                              onChange={(e) => handleCargaFamiliarChange(index, "parentesco", e.target.value)}
                            >
                              <option value="">Seleccionar</option>
                              <option value="Madre">Madre</option>
                              <option value="Padre">Padre</option>
                              <option value="Hijo/a">Hijo/a</option>
                              <option value="Cónyuge">Cónyuge</option>
                              <option value="Otro">Otro</option>
                            </select>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* TAB 4: DOCUMENTOS LEGALES Y ADJUNTOS */}
            {activeTab === "documentos" && (
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <h3
                  style={{
                    margin: 0,
                    fontSize: 16,
                    borderBottom: "1px solid var(--merco-border, #eee)",
                    paddingBottom: 8,
                    color: "var(--merco-text, inherit)",
                  }}
                >
                  Carga de Documentos Legales
                </h3>

                {[
                  { key: "cedula", label: "Cédula de Identidad", boolField: "doc_cedula" },
                  { key: "rif", label: "RIF Actualizado", boolField: "doc_rif" },
                  { key: "titulo", label: "Título Universitario", boolField: "doc_titulo" },
                  { key: "cursos", label: "Certificados de Cursos", boolField: "doc_cursos" },
                  { key: "constancias", label: "Constancias de Trabajo", boolField: "doc_constancias" },
                ].map((doc) => (
                  <div
                    key={doc.key}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: 16,
                      borderRadius: 8,
                      border: "1px solid var(--merco-border, #ccc)",
                      background: form[doc.boolField]
                        ? isDarkMode
                          ? "rgba(40, 167, 69, 0.15)"
                          : "rgba(40, 167, 69, 0.05)"
                        : "transparent",
                      color: "var(--merco-text, inherit)",
                    }}
                  >
                    <div>
                      <strong style={{ display: "block", fontSize: 14 }}>{doc.label}</strong>
                      <span
                        style={{
                          fontSize: 12,
                          color: form[doc.boolField]
                            ? "var(--merco-success, #28a745)"
                            : "var(--merco-muted, #888)",
                        }}
                      >
                        Estado: {form[doc.boolField] ? "✓ Adjuntado (TRUE)" : "✗ Pendiente (FALSE)"}
                      </span>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      {adjuntos[doc.key] ? (
                        <>
                          <span style={{ fontSize: 13 }}>{adjuntos[doc.key].name}</span>
                          <button
                            type="button"
                            className="btn-icon"
                            style={{ color: "var(--merco-danger, #d1435b)" }}
                            onClick={() => handleFileRemove(doc.key)}
                          >
                            ✕
                          </button>
                        </>
                      ) : (
                        <input
                          type="file"
                          onChange={(e) => handleFileUpload(doc.key, e.target.files[0])}
                        />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* BOTÓN INFERIOR DE ACCIÓN */}
            <div
              style={{
                display: "flex",
                justifyContent: "flex-end",
                marginTop: 24,
                paddingTop: 16,
                borderTop: "1px solid var(--merco-border, #ccc)",
              }}
            >
              <button type="submit" className="btn btn-primary">
                <DynamicIcon name="FiSave" /> Guardar Expediente
              </button>
            </div>
          </form>
        </div>
      </div>
    </SystemLayout>
  );
}