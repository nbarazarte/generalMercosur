import { useState, useEffect, useMemo, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import copy from "copy-to-clipboard";
import axios from "axios";
import axiosTickets from "../../../../api/axiosTickets";
import { useSelector } from "react-redux";
import { useCreateBlockNote } from "@blocknote/react";
import { es } from "@blocknote/core/locales";

export function useTickets() {
  const currentUserId = useSelector((state) => state.auth?.user?.id);
  const currentUserRole = useSelector(
    (state) =>
      state.auth?.user?.sistemasOpciones?.find(
        (sys) => sys.sistema === "Tickets",
      )?.rol,
  );

  const currentUserDepartamento = useSelector(
    (state) => state.auth?.user?.departamento,
  );

  const currentUserDepartamento_id = useSelector(
    (state) => state.auth?.user?.departamento_id,
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const [ticketsAdmin, setTicketsAdmin] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [totalRegistros, setTotalRegistros] = useState(0);
  const [kpisAbsolutos, setKpisAbsolutos] = useState({
    total_tickets: 0,
    en_progreso: 0,
    en_aprobacion: 0,
    pendiente_usuario: 0,
    espera_proveedor: 0,
    vencido: 0,
    cancelado: 0,
    cerrado: 0,
  });
  const [loading, setLoading] = useState(true);

  const [listaDepartamentos, setListaDepartamentos] = useState([]);
  const [listaUsuarios, setListaUsuarios] = useState([]);
  const [empleadosFiltrados, setEmpleadosFiltrados] = useState([]);

  const [canales, setCanales] = useState([]);
  const [prioridades, setPrioridades] = useState([]);
  const [tiposTicket, setTiposTicket] = useState([]);
  const [listaEstatus, setListaEstatus] = useState([]);
  const [categoriaExterna, setCategoriaExterna] = useState([]);
  const [categoriaInterna, setCategoriaInterna] = useState([]);

  // Estados de Filtros (MEP)
  const [fBuscar, setFBuscar] = useState("");
  const [fBuscarDebounced, setFBuscarDebounced] = useState("");
  const [fTipoTicket, setFTipoTicket] = useState("");
  const [fEstado, setFEstado] = useState("");
  const [fPrioridad, setFPrioridad] = useState("");
  const [fCanal, setFCanal] = useState("");
  const [fDepartamento, setFDepartamento] = useState("");
  const [fCategoria, setFCategoria] = useState("");
  const [fAgente, setFAgente] = useState("");
  const [fTipoPersona, setFTipoPersona] = useState("");

  // Estados de Filtros (ADMIN)
  const [fBuscarAdmin, setFBuscarAdmin] = useState("");
  const [fEstadoAdmin, setFEstadoAdmin] = useState("");
  const [fPrioridadAdmin, setFPrioridadAdmin] = useState("");
  const [fCanalAdmin, setFCanalAdmin] = useState("");
  const [fCategoriaAdmin, setFCategoriaAdmin] = useState("");
  const [fAgenteAdmin, setFAgenteAdmin] = useState("");

  const [fTipoFecha, setFTipoFecha] = useState("");
  const [fFechaCalendario, setFFechaCalendario] = useState("");
  const [fHora, setFHora] = useState("");
  const [fMinuto, setFMinuto] = useState("");

  const [paginaActual, setPaginaActual] = useState(1);
  const [porPagina, setPorPagina] = useState(5);

  const [ticketSeleccionado, setTicketSeleccionado] = useState(null);
  const [nuevoEstatusId, setNuevoEstatusId] = useState("");
  const [nuevoAsignadoId, setNuevoAsignadoId] = useState("");
  const [nuevoPrioridadId, setNuevoPrioridadId] = useState("");
  const [modalDepartamentoId, setModalDepartamentoId] = useState("");
  const [respuestaTexto, setRespuestaTexto] = useState("");
  const [tabActiva, setTabActiva] = useState("descripcion");
  const [bitacoraList, setBitacoraList] = useState([]);
  const [errorModal, setErrorModal] = useState("");
  const [toast, setToast] = useState(null);

  const [isDarkMode, setIsDarkMode] = useState(
    () =>
      document.documentElement.classList.contains("dark") ||
      document.body.classList.contains("dark"),
  );

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const darkActive =
        document.documentElement.classList.contains("dark") ||
        document.body.classList.contains("dark");
      setIsDarkMode(darkActive);
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFBuscarDebounced(fBuscar);
    }, 300);
    return () => clearTimeout(timer);
  }, [fBuscar]);

  const uploadFileForReply = async (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
      reader.readAsDataURL(file);
    });
  };

  const editorRespuesta = useCreateBlockNote(
    { uploadFile: uploadFileForReply, dictionary: es },
    [],
  );

  const handleEditorRespuestaChange = async () => {
    if (!editorRespuesta) return;
    try {
      const html = await editorRespuesta.blocksToHTMLLossy(
        editorRespuesta.document,
      );
      setRespuestaTexto(html);
      if (errorModal) setErrorModal("");
    } catch (err) {
      console.error("Error al convertir bloques de respuesta a HTML:", err);
    }
  };

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const copiarTextoClipboard = (e, texto, etiqueta = "Texto") => {
    e.stopPropagation();
    copy(texto);
    showToast(`¡${etiqueta} copiado al portapapeles!`, "success");
  };

  const esFiltroInterno = useMemo(() => {
    if (!fTipoTicket) return false;
    const seleccionado = tiposTicket.find(
      (t) => Number(t.id) === Number(fTipoTicket),
    );
    return seleccionado
      ? seleccionado.str_nombre.toLowerCase().includes("interno")
      : false;
  }, [fTipoTicket, tiposTicket]);

  const construirParamsListado = useCallback(
    (overrides = {}) => {
      const pag = overrides.pagina ?? paginaActual;
      const tam = overrides.porPagina ?? porPagina;
      const textoBuscar = overrides.buscar ?? fBuscarDebounced;

      return {
        rol: currentUserRole,
        departamento: currentUserDepartamento_id,
        limit: tam,
        offset: (pag - 1) * tam,
        ...(fTipoTicket && { tipo_ticket_id: fTipoTicket }),
        ...(fEstado && { estatus_id: fEstado }),
        ...(fPrioridad && { prioridad_id: fPrioridad }),
        ...(!esFiltroInterno && fCanal && { canal_id: fCanal }),
        ...(fDepartamento && { departamento_id: fDepartamento }),
        ...(fAgente && { usuario_asignado_id: fAgente }),
        ...(fCategoria && { categoria_id: fCategoria }),
        ...(fTipoPersona && { tipo_persona: fTipoPersona }),
        ...(fTipoFecha && { tipo_fecha: fTipoFecha }),
        ...(fFechaCalendario && { fecha_calendario: fFechaCalendario }),
        ...(fHora !== "" && { hora: fHora }),
        ...(fMinuto !== "" && { minuto: fMinuto }),
        ...(textoBuscar.trim() && { buscar: textoBuscar.trim() }),
        ...overrides.extraParams,
      };
    },
    [
      paginaActual,
      porPagina,
      fBuscarDebounced,
      currentUserRole,
      currentUserDepartamento_id,
      fTipoTicket,
      fEstado,
      fPrioridad,
      esFiltroInterno,
      fCanal,
      fDepartamento,
      fAgente,
      fCategoria,
      fTipoPersona,
      fTipoFecha,
      fFechaCalendario,
      fHora,
      fMinuto,
    ],
  );

  const fetchTicketsSolo = useCallback(
    async (overrides = {}) => {
      try {
        setLoading(true);
        const resTickets = await axiosTickets.get("/listar", {
          params: construirParamsListado(overrides),
        });

        if (resTickets.data && resTickets.data.success) {
          const lista = resTickets.data.tickets || [];
          setTickets(lista);
          setTotalRegistros(
            typeof resTickets.data.total === "number"
              ? resTickets.data.total
              : lista.length,
          );
          return lista;
        }
      } catch (err) {
        console.error("Error al cargar /listar:", err);
        showToast("Error al cargar los casos de tickets.", "error");
      } finally {
        setLoading(false);
      }
      return [];
    },
    [construirParamsListado],
  );

  const fetchKpisAbsolutos = useCallback(async () => {
    try {
      const paramsKpi = construirParamsListado();
      delete paramsKpi.limit;
      delete paramsKpi.offset;
      delete paramsKpi.exportar;

      const resKpi = await axiosTickets.get("/dashboard/kpis", {
        params: paramsKpi,
      });

      if (
        resKpi.data?.success &&
        Array.isArray(resKpi.data.kpis) &&
        resKpi.data.kpis[0]
      ) {
        const row = resKpi.data.kpis[0];
        setKpisAbsolutos({
          total_tickets: Number(row.total_tickets || 0),
          en_progreso: Number(row.en_progreso || 0),
          en_aprobacion: Number(row.en_aprobacion || 0),
          pendiente_usuario: Number(row.pendiente_usuario || 0),
          espera_proveedor: Number(row.espera_proveedor || 0),
          vencido: Number(row.vencido || 0),
          cancelado: Number(row.cancelado || 0),
          cerrado: Number(row.cerrado || 0),
        });
      }
    } catch (err) {
      console.error("Error al cargar /dashboard/kpis:", err);
    }
  }, [construirParamsListado]);

  const fetchCatalogosIniciales = async () => {
    try {
      try {
        const resTicketsAdmin = await axios.get(
          "https://cm.mercosur.com.ve/consulta_tickets",
        );
        if (resTicketsAdmin.data) {
          setTicketsAdmin(resTicketsAdmin.data.registros);
        }
      } catch (err) {
        console.error("Error al cargar consulta_tickets:", err);
      }

      try {
        const resMaestros = await axiosTickets.get("/datos-maestros");
        if (resMaestros.data && resMaestros.data.success) {
          setCanales(resMaestros.data.canales || []);
          setPrioridades(resMaestros.data.prioridades || []);
          setTiposTicket(resMaestros.data.tipoTicket || []);
          setListaEstatus(resMaestros.data.estatus || []);
          setCategoriaExterna(
            resMaestros.data.categoria_externa ||
              resMaestros.data.categorias_externas ||
              [],
          );
          setCategoriaInterna(
            resMaestros.data.categoria_interna ||
              resMaestros.data.categorias_internas ||
              [],
          );
        }
      } catch (err) {
        console.error("Error al cargar /datos-maestros:", err);
      }

      try {
        const resDeptUsers = await axiosTickets.get("/departamentos-usuarios");
        if (resDeptUsers.data && resDeptUsers.data.success) {
          setListaDepartamentos(
            resDeptUsers.data.departamentos || resDeptUsers.data.data || [],
          );
          setListaUsuarios(
            resDeptUsers.data.usuarios || resDeptUsers.data.users || [],
          );
        }
      } catch (err) {
        console.warn("Endpoint /departamentos-usuarios falló:", err);
      }
    } catch (error) {
      console.error("Error general en fetchCatalogosIniciales:", error);
    }
  };

  useEffect(() => {
    fetchCatalogosIniciales();
  }, []);

  useEffect(() => {
    fetchTicketsSolo();
  }, [fetchTicketsSolo]);

  useEffect(() => {
    fetchKpisAbsolutos();
  }, [fetchKpisAbsolutos]);

  useEffect(() => {
    const ticketIdParam = searchParams.get("abrirTicket");
    if (!ticketIdParam) return;
    const idBuscado = Number(ticketIdParam);
    searchParams.delete("abrirTicket");
    setSearchParams(searchParams, { replace: true });

    fetchTicketsSolo({ pagina: 1, porPagina: 100 }).then((listaActualizada) => {
      const ticketEncontrado = listaActualizada.find(
        (t) => Number(t.id) === idBuscado,
      );
      if (ticketEncontrado) abrirDetalle(ticketEncontrado);
    });
  }, [searchParams]);

  useEffect(() => {
    if (fDepartamento) {
      setEmpleadosFiltrados(
        listaUsuarios.filter(
          (u) => Number(u.departamento_id) === Number(fDepartamento),
        ),
      );
    } else {
      setEmpleadosFiltrados(listaUsuarios);
    }
    setFAgente("");
  }, [fDepartamento, listaUsuarios]);

  const usuariosModalFiltrados = useMemo(() => {
    if (!modalDepartamentoId) return listaUsuarios;
    return listaUsuarios.filter(
      (u) => Number(u.departamento_id) === Number(modalDepartamentoId),
    );
  }, [modalDepartamentoId, listaUsuarios]);

  const estatusModalDisponibles = useMemo(() => {
    return listaEstatus.filter(
      (est) => !(est.str_nombre || "").toLowerCase().includes("vencido"),
    );
  }, [listaEstatus]);

  const categoriasFiltradas = useMemo(() => {
    const todas = [...categoriaExterna, ...categoriaInterna];
    if (!fTipoTicket || fTipoTicket === "") return todas;

    const seleccionado = tiposTicket.find(
      (t) => Number(t.id) === Number(fTipoTicket),
    );
    if (!seleccionado) return todas;

    const nombreTipo = (seleccionado.str_nombre || "").toLowerCase();
    if (nombreTipo.includes("interno"))
      return categoriaInterna.length > 0 ? categoriaInterna : todas;
    if (nombreTipo.includes("externo") || nombreTipo.includes("app"))
      return categoriaExterna.length > 0 ? categoriaExterna : todas;

    return todas;
  }, [fTipoTicket, tiposTicket, categoriaExterna, categoriaInterna]);

  useEffect(() => {
    if (fCategoria && categoriasFiltradas.length > 0) {
      const existe = categoriasFiltradas.some(
        (c) => Number(c.id) === Number(fCategoria),
      );
      if (!existe) setFCategoria("");
    }
  }, [fTipoTicket, categoriasFiltradas]);

  useEffect(() => {
    if (esFiltroInterno) {
      setFCanal("");
      setFTipoPersona("");
    }
  }, [esFiltroInterno]);

  useEffect(() => {
    setPaginaActual(1);
  }, [
    fBuscarDebounced,
    fTipoTicket,
    fEstado,
    fPrioridad,
    fCanal,
    fDepartamento,
    fCategoria,
    fAgente,
    fTipoPersona,
    fTipoFecha,
    fFechaCalendario,
    fHora,
    fMinuto,
    porPagina,
  ]);

  const limpiarFiltros = () => {
    setFBuscar("");
    setFBuscarDebounced("");
    setFTipoTicket("");
    setFEstado("");
    setFPrioridad("");
    setFCanal("");
    setFDepartamento("");
    setFCategoria("");
    setFAgente("");
    setFTipoPersona("");
    setFTipoFecha("");
    setFFechaCalendario("");
    setFHora("");
    setFMinuto("");
    setPaginaActual(1);
  };

  const abrirDetalle = async (ticket) => {
    setTicketSeleccionado(ticket);
    setNuevoEstatusId(ticket.estatus_id ? String(ticket.estatus_id) : "");
    setNuevoAsignadoId(
      ticket.usuario_asignado_id ? String(ticket.usuario_asignado_id) : "",
    );
    setNuevoPrioridadId(ticket.prioridad_id ? String(ticket.prioridad_id) : "");
    setModalDepartamentoId(
      ticket.departamento_id ? String(ticket.departamento_id) : "",
    );
    setRespuestaTexto("");
    setErrorModal("");
    setTabActiva("descripcion");

    if (editorRespuesta) {
      try {
        await editorRespuesta.replaceBlocks(editorRespuesta.document, [
          { type: "paragraph", content: "" },
        ]);
      } catch (err) {
        console.error("Error al limpiar editor de respuesta:", err);
      }
    }

    try {
      const res = await axiosTickets.get(`/bitacora/${ticket.id}`);
      if (res.data.success) setBitacoraList(res.data.bitacora || []);
    } catch (err) {
      setBitacoraList([]);
    }
  };

  const esTicketBloqueado = useMemo(() => {
    if (!ticketSeleccionado) return false;
    const estatusStr = (ticketSeleccionado.estatus_nombre || "").toLowerCase();
    return (
      estatusStr.includes("cerrado") ||
      estatusStr.includes("cancelado") ||
      estatusStr.includes("vencido")
    );
  }, [ticketSeleccionado]);

  const handleGuardarCambiosTicket = async (e) => {
    e.preventDefault();
    if (!ticketSeleccionado) return;
    const estatusCambiado =
      Number(nuevoEstatusId) !== Number(ticketSeleccionado.estatus_id);

    const htmlRespuesta = editorRespuesta
      ? await editorRespuesta.blocksToHTMLLossy(editorRespuesta.document)
      : respuestaTexto;
    const textoPlanoRespuesta = htmlRespuesta.replace(/<[^>]*>/g, "").trim();

    if (
      estatusCambiado &&
      (!textoPlanoRespuesta || htmlRespuesta === "<p></p>")
    ) {
      setErrorModal(
        "Debe ingresar una respuesta o avance en la bitácora al cambiar el estatus.",
      );
      return;
    }

    setErrorModal("");
    try {
      const response = await axiosTickets.put(
        `/actualizar/${ticketSeleccionado.id}`,
        {
          estatus_id:
            nuevoEstatusId !== ""
              ? Number(nuevoEstatusId)
              : Number(ticketSeleccionado.estatus_id),
          usuario_asignado_id:
            nuevoAsignadoId !== "" && nuevoAsignadoId !== "null"
              ? Number(nuevoAsignadoId)
              : null,
          departamento_id:
            modalDepartamentoId !== ""
              ? Number(modalDepartamentoId)
              : Number(ticketSeleccionado.departamento_id),
          prioridad_id:
            nuevoPrioridadId !== ""
              ? Number(nuevoPrioridadId)
              : Number(ticketSeleccionado.prioridad_id),
          str_descripcion_respuesta: htmlRespuesta.trim(),
        },
      );

      if (response.data.success) {
        showToast("Ticket actualizado exitosamente.", "success");
        setTicketSeleccionado(null);
        setRespuestaTexto("");
        setErrorModal("");
        if (editorRespuesta) {
          await editorRespuesta.replaceBlocks(editorRespuesta.document, [
            { type: "paragraph", content: "" },
          ]);
        }
        fetchTicketsSolo();
        fetchKpisAbsolutos();
      }
    } catch (error) {
      const mensajeError =
        error.response?.data?.error || "Error al guardar los cambios.";
      setErrorModal(mensajeError);
      showToast(mensajeError, "error");
    }
  };

  // Ya paginado y filtrado desde el backend
  const ticketsPaginados = tickets;
  const ticketsFiltrados = tickets;
  const totalPaginas = Math.ceil(totalRegistros / porPagina) || 1;
  const registroInicio =
    totalRegistros === 0 ? 0 : (paginaActual - 1) * porPagina + 1;
  const registroFin = Math.min(paginaActual * porPagina, totalRegistros);

  const formatearTiempoPausa = (minutosPausa) => {
    if (!(Number(minutosPausa) > 0)) return "";

    const totalSegundos = Math.round(Number(minutosPausa) * 60);
    const dias = Math.floor(totalSegundos / (60 * 60 * 24));
    const horas = Math.floor((totalSegundos % (60 * 60 * 24)) / (60 * 60));
    const minutos = Math.floor((totalSegundos % (60 * 60)) / 60);
    const segundos = totalSegundos % 60;

    const partes = [];
    if (dias > 0) partes.push(`${dias}d`);
    if (horas > 0) partes.push(`${horas}h`);
    if (minutos > 0) partes.push(`${minutos}m`);
    if (segundos > 0 || partes.length === 0) partes.push(`${segundos}s`);

    return `${partes.join(" ")}`;
  };

  const exportarExcel = async () => {
    try {
      const resExport = await axiosTickets.get("/listar", {
        params: construirParamsListado({
          extraParams: { exportar: "true" },
        }),
      });
      const registrosExportar = resExport.data?.tickets || [];

      if (registrosExportar.length === 0) {
        showToast(
          "No hay registros para exportar con los filtros actuales.",
          "error",
        );
        return;
      }

      const formatearTextoFecha = (fechaStr) => {
        if (!fechaStr) return "";
        try {
          const fecha = new Date(fechaStr);
          if (isNaN(fecha.getTime())) return String(fechaStr);
          return fecha.toISOString().replace("T", " ").substring(0, 19);
        } catch {
          return String(fechaStr);
        }
      };

      const filasCsv = [];

      filasCsv.push([
        "Código",
        "Asunto",
        "Estado",
        "Prioridad",
        "Canal",
        "RIF",
        "Cliente",
        "Operador",
        "Categoria",
        "Creado",
        "Primera Respuesta",
        "Resolucion",
        "Cierre",
        "Vencimiento SLA",
        "SLA (hrs)",
        "Minutos Pausa",
        "Departamento",
        "Asignado A",
        "Duración",
        "Tipo",
      ]);

      registrosExportar.forEach((t) => {
        const tipoLower = (t.tipo_ticket || "").toLowerCase();
        const esExterno =
          tipoLower.includes("externo") || tipoLower.includes("app");
        const clienteNombre =
          esExterno && (t.solicitante_nombre || t.cliente_nombre)
            ? (
                t.solicitante_nombre ||
                `${t.cliente_nombre} ${t.cliente_apellido || ""}`
              ).trim()
            : esExterno
              ? "Cliente Externo"
              : "N/A";
        const clienteDoc = esExterno
          ? t.solicitante_documento || t.cliente_cedula || t.cliente_rif || "—"
          : "N/A";
        const asignado = t.asignado_nombre
          ? `${t.asignado_nombre} ${t.asignado_apellido || ""}`.trim()
          : "Sin asignar";

        const slaTexto = t.int_sla ? `${t.int_sla} hrs` : "";
        const pausaTexto = formatearTiempoPausa(t.int_minutos_pausa);

        const columnaMinutosPausa = pausaTexto
          ? `${pausaTexto}`
          : (t.int_minutos_pausa ?? "");

        filasCsv.push([
          t.str_ticket || "",
          t.str_asunto || "",
          t.estatus_nombre || "",
          t.prioridad_nombre || "",
          t.canal_nombre || "",
          clienteDoc,
          clienteNombre,
          `${t.creador_nombre || ""} ${t.creador_apellido || ""}`.trim() || "",
          t.nombre_categoria || "",
          formatearTextoFecha(t.created_at),
          formatearTextoFecha(t.created_at),
          t.dmt_fecha_cierre ? formatearTextoFecha(t.dmt_fecha_cierre) : "-",
          t.dmt_fecha_cierre ? formatearTextoFecha(t.dmt_fecha_cierre) : "-",
          t.dmt_fecha_vencimiento_sla
            ? formatearTextoFecha(t.dmt_fecha_vencimiento_sla)
            : "",
          slaTexto,
          columnaMinutosPausa,
          t.departamento_nombre || "",
          asignado,
          t.tiempo_resolucion || "En curso",
          t.tipo_ticket || "",
        ]);
      });

      const contenidoCsv = filasCsv
        .map((e) =>
          e.map((val) => `"${String(val).replace(/"/g, '""')}"`).join(";"),
        )
        .join("\n");

      const blob = new Blob(["\ufeff" + contenidoCsv], {
        type: "text/csv;charset=utf-8;",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      const fechaActual = new Date().toISOString().slice(0, 10);
      link.setAttribute("href", url);
      link.setAttribute("download", `mep-${fechaActual}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      showToast("Exportación de tickets exitosa.", "success");
    } catch (err) {
      console.error("Error al exportar tickets:", err);
      showToast("Error al exportar los tickets.", "error");
    }
  };

  const exportarExcelTicketsAdminYMep = () => {
    showToast("Exportación de tickets exitosa.", "success");
  };

  const conteoKpi = useMemo(
    () => ({
      totalTickets: kpisAbsolutos.total_tickets,
      "En Progreso": kpisAbsolutos.en_progreso,
      "En Aprobación": kpisAbsolutos.en_aprobacion,
      "Esperando Cliente": kpisAbsolutos.pendiente_usuario,
      "Esperando Proveedor": kpisAbsolutos.espera_proveedor,
      Vencido: kpisAbsolutos.vencido,
      Cerrado: kpisAbsolutos.cerrado,
      Cancelado: kpisAbsolutos.cancelado,
      porVencer: 0,
    }),
    [kpisAbsolutos],
  );

  return {
    loading,
    ticketsFiltrados,
    ticketsPaginados,
    totalRegistros,
    kpisAbsolutos,
    listaDepartamentos,
    listaUsuarios,
    empleadosFiltrados,
    canales,
    prioridades,
    tiposTicket,
    listaEstatus,
    categorias: categoriasFiltradas,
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
    fTipoPersona,
    setFTipoPersona,
    fTipoFecha,
    setFTipoFecha,
    fFechaCalendario,
    setFFechaCalendario,
    fHora,
    setFHora,
    fMinuto,
    setFMinuto,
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
    currentUserDepartamento,
  };
}
