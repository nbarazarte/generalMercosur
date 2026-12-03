import SystemLayout from "../../layouts/SystemLayout";
import { useTickets } from "./hooks/useTickets";
import { TicketsFiltros } from "./components/TicketsFiltros";
import { TicketDetalleModal } from "./components/TicketDetalleModal";
import { DynamicIcon } from "../../../components/IconCatalog";
import formatearFechaHora from "../../../components/formatearFechaHora";

export default function Tickets() {
  const {
    loading,
    ticketsFiltrados,
    ticketsPaginados,
    listaDepartamentos,
    empleadosFiltrados,
    canales,
    prioridades,
    tiposTicket,
    listaEstatus,
    categorias,
    fBuscar,
    setFBuscar,
    fTipoTicket,
    setFTipoTicket,
    fEstado,
    setFEstado,
    fPrioridad,
    setFPrioridad,
    fCanal,
    setFCanal,
    fDepartamento,
    setFDepartamento,
    fCategoria,
    setFCategoria,
    fAgente,
    setFAgente,
    fTipoFecha,
    setFTipoFecha,
    fFechaCalendario,
    setFFechaCalendario,
    fHora,
    setFHora,
    fMinuto,
    setFMinuto,
    fTipoPersona, // Estado de tipo de persona recibido del hook
    setFTipoPersona, // Función para actualizar el tipo de persona
    paginaActual,
    setPaginaActual,
    porPagina,
    setPorPagina,
    totalPaginas,
    registroInicio,
    registroFin,
    ticketSeleccionado,
    setTicketSeleccionado,
    nuevoEstatusId,
    setNuevoEstatusId,
    nuevoAsignadoId,
    setNuevoAsignadoId,
    nuevoPrioridadId,
    setNuevoPrioridadId,
    modalDepartamentoId,
    setModalDepartamentoId,
    respuestaTexto,
    setRespuestaTexto,
    tabActiva,
    setTabActiva,
    bitacoraList,
    errorModal,
    toast,
    esFiltroInterno,
    esTicketBloqueado,
    usuariosModalFiltrados,
    estatusModalDisponibles,
    limpiarFiltros,
    exportarExcel,
    exportarExcelTicketsAdminYMep,
    abrirDetalle,
    handleGuardarCambiosTicket,
    copiarTextoClipboard,
    conteoKpi,
    editorRespuesta,
    handleEditorRespuestaChange,
    isDarkMode,
    currentUserId,
    currentUserRole,
    currentUserDepartamento_id,
    currentUserDepartamento,
    fBuscarAdmin,
    setFBuscarAdmin,
    fEstadoAdmin,
    setFEstadoAdmin,
    fPrioridadAdmin,
    setFPrioridadAdmin,
    fCanalAdmin,
    setFCanalAdmin,
    fCategoriaAdmin,
    setFCategoriaAdmin,
    fAgenteAdmin,
    setFAgenteAdmin,
  } = useTickets();

  const tarjetasEstatus = [
    {
      titulo: "Total Tickets",
      valor: ticketsFiltrados.length,
      icono: "HiTicket",
      color: "#3B82F6",
    },
    {
      titulo: "En Progreso",
      valor: conteoKpi["En Progreso"] || 0,
      icono: "FiClock",
      color: "#3B82F6",
    },
    {
      titulo: "En Aprobación",
      valor: conteoKpi["En Aprobación"] || 0,
      icono: "FiAlertCircle",
      color: "#EC4899",
    },
    {
      titulo: "Esperando Cliente",
      valor: conteoKpi["Esperando Cliente"] || 0,
      icono: "FiUser",
      color: "#F59E0B",
    },
    {
      titulo: "Esperando Proveedor",
      valor: conteoKpi["Esperando Proveedor"] || 0,
      icono: "FaUserClock",
      color: "#A855F7",
    },
    {
      titulo: "Vencidos",
      valor: conteoKpi["Vencido"] || 0,
      icono: "FiAlertTriangle",
      color: "#DC2626",
    },
    {
      titulo: "Cerrados",
      valor: conteoKpi["Cerrado"] || 0,
      icono: "FiArchive",
      color: "#059669",
    },
    {
      titulo: "Cancelados",
      valor: conteoKpi["Cancelado"] || 0,
      icono: "FiXCircle",
      color: "#0EA5E9",
    },
  ];

  const filtroStyle = {
    padding: "8px 12px",
    borderRadius: 6,
    border: "1px solid var(--merco-border)",
    fontSize: "12px",
    background: "var(--merco-surface, #fff)",
    color: "inherit",
    outline: "none",
  };

  const handlePorPaginaChange = (e) => {
    const nuevoValor = Number(e.target.value);
    setPorPagina(nuevoValor);
    setPaginaActual(1);
  };

  const depNormalizado = currentUserDepartamento
    ?.toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  return (
    <SystemLayout identificacion="Tickets" opcionMenu="Tickets">
      {toast && (
        <div
          style={{
            position: "fixed",
            bottom: 24,
            right: 24,
            zIndex: 9999,
            padding: "12px 20px",
            borderRadius: 8,
            background: toast.type === "success" ? "#10b981" : "#ef4444",
            color: "#fff",
            fontWeight: 500,
          }}
        >
          {toast.message}
        </div>
      )}

      <div
        style={{ fontFamily: "var(--font-sans, system-ui)", padding: "10px 0" }}
      >
        {/* TARJETAS KPI */}
        <div
          className="ma-stats"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "12px",
            marginBottom: "16px",
          }}
        >
          {tarjetasEstatus.map((item, index) => (
            <div className="ma-stat" key={index}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 6,
                }}
              >
                <span
                  style={{
                    fontSize: 18,
                    color: item.color,
                    display: "inline-flex",
                  }}
                >
                  <DynamicIcon name={item.icono} fallback="FiFolder" />
                </span>
              </div>
              <div className="val">{item.valor}</div>
              <div className="lbl" style={{ marginTop: 2 }}>
                {item.titulo}
              </div>
            </div>
          ))}
        </div>

        <TicketsFiltros
          fTipoTicket={fTipoTicket}
          setFTipoTicket={setFTipoTicket}
          fEstado={fEstado}
          setFEstado={setFEstado}
          fDepartamento={fDepartamento}
          setFDepartamento={setFDepartamento}
          fCategoria={fCategoria}
          setFCategoria={setFCategoria}
          categorias={categorias}
          fAgente={fAgente}
          setFAgente={setFAgente}
          fPrioridad={fPrioridad}
          setFPrioridad={setFPrioridad}
          fCanal={fCanal}
          setFCanal={setFCanal}
          fTipoFecha={fTipoFecha}
          setFTipoFecha={setFTipoFecha}
          fFechaCalendario={fFechaCalendario}
          setFFechaCalendario={setFFechaCalendario}
          fHora={fHora}
          setFHora={setFHora}
          fMinuto={fMinuto}
          setFMinuto={setFMinuto}
          fBuscar={fBuscar}
          setFBuscar={setFBuscar}
          fTipoPersona={fTipoPersona} // Pasamos el estado de tipo de persona
          setFTipoPersona={setFTipoPersona} // Pasamos la función actualizadora
          tiposTicket={tiposTicket}
          listaEstatus={listaEstatus}
          listaDepartamentos={listaDepartamentos}
          empleadosFiltrados={empleadosFiltrados}
          prioridades={prioridades}
          canales={canales}
          esFiltroInterno={esFiltroInterno}
          limpiarFiltros={limpiarFiltros}
          exportarExcel={exportarExcel}
          exportarExcelTicketsAdminYMep={exportarExcelTicketsAdminYMep}
          filtroStyle={filtroStyle}

          fBuscarAdmin={fBuscarAdmin}
          setFBuscarAdmin={setFBuscarAdmin}
          fEstadoAdmin={fEstadoAdmin}
          setFEstadoAdmin={setFEstadoAdmin}
          fPrioridadAdmin={fPrioridadAdmin}
          setFPrioridadAdmin={setFPrioridadAdmin}
          fCanalAdmin={fCanalAdmin}
          setFCanalAdmin={setFCanalAdmin}
          fCategoriaAdmin={fCategoriaAdmin}
          setFCategoriaAdmin={setFCategoriaAdmin}
          fAgenteAdmin={fAgenteAdmin}
          setFAgenteAdmin={setFAgenteAdmin}
          currentUserRole={currentUserRole}
          currentUserDepartamento={currentUserDepartamento}
        />

        {/* TABLA DE CASOS */}
        <div
          className="ma-card"
          style={{ marginTop: 15, display: "flex", flexDirection: "column" }}
        >
          <div style={{ overflowX: "auto" }}>
            <table className="ma-table" style={{ fontSize: "12px" }}>
              <thead>
                <tr>
                  <th>TICKET</th>
                  {currentUserRole?.includes("operador") && (
                    <>
                      <th>TIPO</th>
                      <th>CANAL</th>
                    </>
                  )}
                  {currentUserRole?.includes("administrador") ||
                    (currentUserRole?.includes("gerente") && (
                      <th>CREADO POR</th>
                    ))}
                  {currentUserRole?.includes("operador") && (
                    <th>CLIENTE / AFECTADO</th>
                  )}
                  <th>ASUNTO</th>
                  <th>PRIORIDAD</th>
                  <th>DEPARTAMENTO</th>
                  <th>ASIGNADO A</th>
                  <th>CREACIÓN</th>
                  <th>VENCIMIENTO</th>
                  <th>CIERRE</th>
                  <th>SLA</th>
                  <th>ESTADO</th>
                  <th>DURACION</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td
                      colSpan="15"
                      style={{ textAlign: "center", padding: "30px" }}
                    >
                      Cargando tickets...
                    </td>
                  </tr>
                ) : ticketsPaginados.length === 0 ? (
                  <tr>
                    <td
                      colSpan="15"
                      style={{
                        textAlign: "center",
                        padding: "40px",
                        color: "var(--merco-muted)",
                      }}
                    >
                      No se encontraron tickets con los filtros aplicados.
                    </td>
                  </tr>
                ) : (
                  ticketsPaginados.map((t) => {
                    const tipoLower = (t.tipo_ticket || "").toLowerCase();
                    const esExterno =
                      tipoLower.includes("externo") ||
                      tipoLower.includes("app");

                    const nombreEstatus = t.estatus_nombre || "En Progreso";
                    const estName = nombreEstatus.toLowerCase();
                    const esCanceladoModal = estName.includes("cancelado");
                    const esRojo =
                      estName.includes("vencido") ||
                      estName.includes("urgente");
                    const esEnProgreso = estName.includes("en progreso");
                    const esEnEspera =
                      estName.includes("esperando") ||
                      estName.includes("pendiente");

                    return (
                      <tr
                        key={t.id}
                        onClick={() => abrirDetalle(t)}
                        style={{ fontSize: "12px", cursor: "pointer" }}
                        title="Haz clic para ver detalles"
                      >
                        <td>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "6px",
                            }}
                          >
                            <b>{t.str_ticket}</b>
                            <button
                              className="btn-icon"
                              onClick={(e) =>
                                copiarTextoClipboard(
                                  e,
                                  t.str_ticket,
                                  `Código ${t.str_ticket}`,
                                )
                              }
                              title="Copiar código"
                              style={{ padding: "4px" }}
                            >
                              <DynamicIcon
                                name="FiCopy"
                                style={{ fontSize: 13 }}
                              />
                            </button>
                          </div>
                        </td>

                        {currentUserRole?.includes("operador") && (
                          <>
                            <td>
                              <span className="tag" style={{ fontSize: 11 }}>
                                {t.tipo_ticket || "—"}
                              </span>
                            </td>

                            <td>
                              <span className="tag" style={{ fontSize: 11 }}>
                                {t.canal_nombre || "—"}
                              </span>
                            </td>
                          </>
                        )}

                        {currentUserRole?.includes("administrador") ||
                          (currentUserRole?.includes("gerente") && (
                            <td>
                              <b>
                                {`${t.creador_nombre || ""} ${t.creador_apellido || ""}`.trim() ||
                                  "—"}
                              </b>
                            </td>
                          ))}

                        {currentUserRole?.includes("operador") && (
                          <td>
                            {esExterno ? (
                              (() => {
                                const cJuridico =
                                  t.cliente_juridico || t.clienteJuridico || {};
                                const cNatural =
                                  t.cliente_natural || t.clienteNatural || {};

                                const razonSocial =
                                  t.cliente_razon_social ||
                                  cJuridico.str_razon_social ||
                                  cJuridico.razon_social ||
                                  t.solicitante_nombre;

                                const rifEmpresa =
                                  t.cliente_rif ||
                                  cJuridico.str_rif ||
                                  cJuridico.rif ||
                                  t.solicitante_documento;

                                const nombreNatural =
                                  t.cliente_nombre ||
                                  cNatural.str_nombre ||
                                  cNatural.nombre ||
                                  t.solicitante_nombre;

                                const apellidoNatural =
                                  t.cliente_apellido ||
                                  cNatural.str_apellido ||
                                  cNatural.apellido ||
                                  "";

                                const cedulaNatural =
                                  t.cliente_cedula ||
                                  cNatural.str_cedula ||
                                  cNatural.cedula ||
                                  t.solicitante_documento;

                                const esJuridicoReal = Boolean(
                                  t.cliente_juridico_id ||
                                  rifEmpresa ||
                                  razonSocial ||
                                  (t.tipo_solicitante &&
                                    t.tipo_solicitante
                                      .toLowerCase()
                                      .includes("jurídico")) ||
                                  (rifEmpresa &&
                                    String(rifEmpresa)
                                      .toLowerCase()
                                      .startsWith("j")),
                                );

                                return (
                                  <div>
                                    <b
                                      style={{
                                        color: "var(--merco-accent, #f95700)",
                                      }}
                                    >
                                      {esJuridicoReal
                                        ? razonSocial || "Empresa sin nombre"
                                        : nombreNatural
                                          ? `${nombreNatural} ${apellidoNatural}`.trim()
                                          : "Cliente"}
                                    </b>
                                    <small
                                      style={{
                                        display: "block",
                                        color: "var(--merco-muted)",
                                        fontSize: "11px",
                                      }}
                                    >
                                      {esJuridicoReal ? "RIF: " : "Cédula: "}
                                      {esJuridicoReal
                                        ? rifEmpresa || "—"
                                        : cedulaNatural || "—"}
                                    </small>
                                  </div>
                                );
                              })()
                            ) : (
                              <span style={{ color: "var(--merco-muted)" }}>
                                N/A
                              </span>
                            )}
                          </td>
                        )}

                        <td style={{ maxWidth: 180 }}>
                          <div
                            style={{
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                            }}
                          >
                            {t.str_asunto}
                          </div>
                        </td>
                        <td>{t.prioridad_nombre || "—"}</td>
                        <td>{t.departamento_nombre || "—"}</td>
                        <td>
                          {t.asignado_nombre
                            ? `${t.asignado_nombre} ${t.asignado_apellido || ""}`
                            : "Sin asignar"}
                        </td>
                        <td style={{ fontSize: 11 }}>
                          {formatearFechaHora(t.created_at)}
                        </td>
                        <td style={{ fontSize: 11 }}>
                          {formatearFechaHora(t.dmt_fecha_vencimiento_sla)}
                        </td>
                        <td style={{ fontSize: 11 }}>
                          {formatearFechaHora(t.dmt_fecha_cierre)}
                        </td>

                        <td
                          style={{ textAlign: "center", whiteSpace: "nowrap" }}
                        >
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              justifyContent: "center",
                              gap: "4px",
                              padding: "4px 12px",
                              borderRadius: "8px",
                              fontSize: "11px",
                              fontWeight: 700,
                              background: "rgba(245, 158, 11, 0.18)",
                              color: "#f59e0b",
                            }}
                          >
                            {t.int_sla ? `${t.int_sla} hrs` : "—"}
                            {Number(t.int_minutos_pausa) > 0 &&
                              (() => {
                                const totalSegundos = Math.round(
                                  Number(t.int_minutos_pausa) * 60,
                                );
                                const dias = Math.floor(
                                  totalSegundos / (60 * 60 * 24),
                                );
                                const horas = Math.floor(
                                  (totalSegundos % (60 * 60 * 24)) / (60 * 60),
                                );
                                const minutos = Math.floor(
                                  (totalSegundos % (60 * 60)) / 60,
                                );
                                const segundos = totalSegundos % 60;

                                const partes = [];
                                if (dias > 0) partes.push(`${dias}d`);
                                if (horas > 0) partes.push(`${horas}h`);
                                if (minutos > 0) partes.push(`${minutos}m`);
                                if (segundos > 0 || partes.length === 0)
                                  partes.push(`${segundos}s`);

                                return (
                                  <span
                                    style={{
                                      fontSize: "10px",
                                      fontWeight: 500,
                                      opacity: 0.85,
                                    }}
                                  >
                                    ({partes.join(" ")} pausada)
                                  </span>
                                );
                              })()}
                          </span>
                        </td>

                        <td>
                          <span
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              position: "relative",
                              padding: "4px 10px",
                              borderRadius: 10,
                              fontSize: 11,
                              fontWeight: 600,
                              background: esEnEspera
                                ? "rgba(168, 85, 247, 0.1)"
                                : esCanceladoModal
                                  ? "rgba(14, 165, 233, 0.1)"
                                  : esRojo
                                    ? "rgba(239, 68, 68, 0.1)"
                                    : esEnProgreso
                                      ? "rgba(59, 130, 246, 0.1)"
                                      : "rgba(16, 185, 129, 0.1)",
                              color: esEnEspera
                                ? "#a855f7"
                                : esCanceladoModal
                                  ? "#0ea5e9"
                                  : esRojo
                                    ? "#ef4444"
                                    : esEnProgreso
                                      ? "#3b82f6"
                                      : "#10b981",
                            }}
                          >
                            {esEnEspera && (
                              <span
                                style={{
                                  position: "absolute",
                                  top: "-5px",
                                  left: "-5px",
                                  width: "16px",
                                  height: "16px",
                                  borderRadius: "50%",
                                  backgroundColor: "#F59E0B",
                                  color: "#FFFFFF",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  boxShadow: "0 2px 4px rgba(0,0,0,0.15)",
                                }}
                                title="En espera"
                              >
                                <DynamicIcon
                                  name="FiPause"
                                  style={{
                                    fontSize: 8,
                                    display: "block",
                                    lineHeight: 1,
                                  }}
                                />
                              </span>
                            )}
                            {nombreEstatus}
                          </span>
                        </td>

                        <td>
                          <span
                            className="tag"
                            style={{ fontSize: 11, fontWeight: 600 }}
                          >
                            {(() => {
                              const estName = (
                                t.estatus_nombre || ""
                              ).toLowerCase();
                              // Si está vencido, mostramos '--'
                              if (estName.includes("vencido")) return "--";
                              // Si ya tiene tiempo de resolución guardado de la BD, lo usamos
                              if (
                                t.tiempo_resolucion &&
                                t.tiempo_resolucion.trim() !== ""
                              )
                                return t.tiempo_resolucion;

                              return "En curso";
                            })()}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINACIÓN */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "12px 20px",
              borderTop: "1px solid var(--merco-border)",
              flexWrap: "wrap",
              gap: 12,
              fontSize: 13,
              color: "var(--merco-muted)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span>
                Mostrando <b>{registroInicio}</b> a <b>{registroFin}</b> de{" "}
                <b>{ticketsFiltrados.length}</b> registros
              </span>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <label htmlFor="porPaginaSelect">Mostrar:</label>
                <select
                  id="porPaginaSelect"
                  value={porPagina}
                  onChange={handlePorPaginaChange}
                  style={{
                    ...filtroStyle,
                    padding: "4px 8px",
                    cursor: "pointer",
                  }}
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={25}>25</option>
                  <option value={50}>50</option>
                  <option value={100}>100</option>
                </select>
                <span>registros</span>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <button
                className="btn btn-ghost"
                disabled={paginaActual === 1}
                onClick={() => setPaginaActual((p) => Math.max(p - 1, 1))}
              >
                Anterior
              </button>
              <span>
                Página {paginaActual} de {totalPaginas}
              </span>
              <button
                className="btn btn-ghost"
                disabled={paginaActual >= totalPaginas}
                onClick={() =>
                  setPaginaActual((p) => Math.min(p + 1, totalPaginas))
                }
              >
                Siguiente
              </button>
            </div>
          </div>
        </div>
      </div>

      <TicketDetalleModal
        ticketSeleccionado={ticketSeleccionado}
        setTicketSeleccionado={setTicketSeleccionado}
        listaEstatus={listaEstatus}
        listaDepartamentos={listaDepartamentos}
        prioridades={prioridades}
        usuariosModalFiltrados={usuariosModalFiltrados}
        estatusModalDisponibles={estatusModalDisponibles}
        nuevoEstatusId={nuevoEstatusId}
        setNuevoEstatusId={setNuevoEstatusId}
        nuevoAsignadoId={nuevoAsignadoId}
        setNuevoAsignadoId={setNuevoAsignadoId}
        nuevoPrioridadId={nuevoPrioridadId}
        setNuevoPrioridadId={setNuevoPrioridadId}
        modalDepartamentoId={modalDepartamentoId}
        setModalDepartamentoId={setModalDepartamentoId}
        respuestaTexto={respuestaTexto}
        setRespuestaTexto={setRespuestaTexto}
        tabActiva={tabActiva}
        setTabActiva={setTabActiva}
        bitacoraList={bitacoraList}
        errorModal={errorModal}
        esTicketBloqueado={esTicketBloqueado}
        handleGuardarCambiosTicket={handleGuardarCambiosTicket}
        copiarTextoClipboard={copiarTextoClipboard}
        filtroStyle={filtroStyle}
        editorRespuesta={editorRespuesta}
        handleEditorRespuestaChange={handleEditorRespuestaChange}
        isDarkMode={isDarkMode}
        currentUserId={currentUserId}
        currentUserRole={currentUserRole}
      />
    </SystemLayout>
  );
}
