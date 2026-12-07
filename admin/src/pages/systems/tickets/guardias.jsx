import { DynamicIcon } from "../../../components/IconCatalog";
import { useGuardias } from "./hooks/useGuardias";

export default function Guardias({ onClose, onShowToast }) {
  const {
    tecnologias,
    tecnologiaId,
    setTecnologiaId,
    loadingTecnologias,
    guardando,
    toast,
    handleGuardarGuardia,
    inputStyle,
    labelStyle,
  } = useGuardias({ onShowToast });

  const onSubmit = async (e) => {
    const ok = await handleGuardarGuardia(e);
    if (ok && typeof onClose === "function") {
      onClose();
    }
  };

  return (
    <>
      {toast && (
        <div
          style={{
            position: "fixed",
            bottom: 24,
            right: 24,
            zIndex: 100001,
            padding: "12px 20px",
            borderRadius: 8,
            background: toast.type === "success" ? "#10b981" : "#ef4444",
            color: "#fff",
            fontWeight: 500,
            fontSize: 13,
          }}
        >
          {toast.message}
        </div>
      )}

      <form onSubmit={onSubmit}>
        <div style={{ marginBottom: 20 }}>
          <label htmlFor="selectTecnologiaGuardia" style={labelStyle}>
            Personal de Tecnología
          </label>
          <select
            id="selectTecnologiaGuardia"
            value={tecnologiaId}
            onChange={(e) => setTecnologiaId(e.target.value)}
            disabled={loadingTecnologias || guardando}
            style={{ ...inputStyle, cursor: "pointer" }}
          >
            <option value="">
              {loadingTecnologias ? "Cargando..." : "Seleccionar"}
            </option>
            {tecnologias.map((item) => {
              const nombreCompleto =
                `${item.str_nombre || ""} ${item.str_apellido || ""}`.trim() ||
                item.str_email ||
                item.id;

              return (
                <option key={item.id} value={String(item.id)}>
                  {nombreCompleto}
                </option>
              );
            })}
          </select>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            gap: 10,
            paddingBottom: 20,
          }}
        >
          {typeof onClose === "function" && (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={onClose}
              disabled={guardando}
            >
              Cancelar
            </button>
          )}
          <button
            type="submit"
            className="btn btn-primary"
            disabled={guardando || loadingTecnologias}
            style={{ width: "fit-content", padding: "6px 14px" }}
          >
            <DynamicIcon name="FiSave" />
            {guardando ? "Guardando..." : "Guardar"}
          </button>
        </div>
      </form>
    </>
  );
}