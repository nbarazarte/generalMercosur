import { useState, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import axiosTickets from "../../../../api/axiosTickets";

export function useGuardias({ onShowToast } = {}) {
  const user = useSelector((state) => state.auth?.user);
  const currentUserId = user?.id;

  const [tecnologias, setTecnologias] = useState([]);
  const [tecnologiaId, setTecnologiaId] = useState("");
  const [loadingTecnologias, setLoadingTecnologias] = useState(false);
  const [guardando, setGuardando] = useState(false);
  const [toast, setToast] = useState(null);

  const toastTimerRef = useRef(null);

  const showToast = (message, type = "success") => {
    if (typeof onShowToast === "function") {
      onShowToast(message, type);
      return;
    }

    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }

    setToast({ message, type });

    toastTimerRef.current = setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 3000);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const fetchTecnologias = async () => {
      setLoadingTecnologias(true);
      try {
        const res = await axiosTickets.get("/listar-tecnologia");
        const lista = Array.isArray(res.data)
          ? res.data
          : res.data?.usuarios || res.data?.tecnologias || res.data?.data || [];
        setTecnologias(lista);
      } catch (error) {
        console.error("Error al cargar /listar-tecnologia:", error);
        showToast("Error al cargar las opciones de tecnología.", "error");
      } finally {
        setLoadingTecnologias(false);
      }
    };

    fetchTecnologias();
  }, []);

  const handleGuardarGuardia = async (e) => {
    if (e) e.preventDefault();

    if (!tecnologiaId) {
      showToast("Por favor seleccione una opción.", "error");
      return false;
    }

    const usuarioSeleccionado = tecnologias.find(
      (item) => String(item.id) === String(tecnologiaId),
    );
    const nombreUsuario =
      `${usuarioSeleccionado?.str_nombre || ""} ${usuarioSeleccionado?.str_apellido || ""}`.trim() ||
      usuarioSeleccionado?.str_email ||
      `ID ${tecnologiaId}`;

    setGuardando(true);
    try {
      await axiosTickets.post("/de-guardia", {
        tecnologia_id: Number(tecnologiaId),
        //usuario_id: currentUserId,
      });
      showToast(`Guardia asignada a ${nombreUsuario}.`, "success");
      return true;
    } catch (error) {
      console.error("Error al guardar en /de-guardia:", error);
      showToast(
        error.response?.data?.error || "Error al guardar la guardia.",
        "error",
      );
      return false;
    } finally {
      setGuardando(false);
    }
  };

  const inputStyle = {
    width: "100%",
    padding: "6px 10px",
    border: "1px solid var(--merco-border, #ccc)",
    borderRadius: "6px",
    fontFamily: "inherit",
    fontSize: "13px",
    background: "var(--input, var(--merco-surface))",
    color: "var(--merco-text)",
  };

  const labelStyle = {
    fontSize: "12px",
    fontWeight: "600",
    marginBottom: "4px",
    display: "block",
  };

  return {
    tecnologias,
    tecnologiaId,
    setTecnologiaId,
    loadingTecnologias,
    guardando,
    toast,
    handleGuardarGuardia,
    inputStyle,
    labelStyle,
  };
}
