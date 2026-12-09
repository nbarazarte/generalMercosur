export function TicketsTableSkeleton({ currentUserRole, filas = 6 }) {
  const roleLower = currentUserRole?.toLowerCase() ?? "";
  const esOperador = roleLower.includes("operador");
  const esAdminOGerente = ["administrador", "gerente"].includes(roleLower);

  return (
    <>
      {Array.from({ length: filas }).map((_, idx) => (
        <tr key={`skeleton-${idx}`} style={{ pointerEvents: "none" }}>
          {/* TICKET */}
          <td>
            <div className="skeleton-bar" style={{ width: "85px" }} />
          </td>

          {/* TIPO y CANAL */}
          {esOperador && (
            <>
              <td>
                <div
                  className="skeleton-bar"
                  style={{ width: "70px", borderRadius: 999 }}
                />
              </td>
              <td>
                <div
                  className="skeleton-bar"
                  style={{ width: "75px", borderRadius: 999 }}
                />
              </td>
            </>
          )}

          {/* CREADO POR */}
          {esAdminOGerente && (
            <td>
              <div className="skeleton-bar" style={{ width: "110px" }} />
            </td>
          )}

          {/* CLIENTE / AFECTADO */}
          {esOperador && (
            <td>
              <div
                className="skeleton-bar"
                style={{ width: "130px", marginBottom: 4 }}
              />
              <div
                className="skeleton-bar"
                style={{ width: "80px", height: 10 }}
              />
            </td>
          )}

          {/* ASUNTO */}
          <td>
            <div className="skeleton-bar" style={{ width: "160px" }} />
          </td>

          {/* PRIORIDAD */}
          <td>
            <div className="skeleton-bar" style={{ width: "65px" }} />
          </td>

          {/* DEPARTAMENTO */}
          <td>
            <div className="skeleton-bar" style={{ width: "100px" }} />
          </td>

          {/* ASIGNADO A */}
          <td>
            <div className="skeleton-bar" style={{ width: "105px" }} />
          </td>

          {/* CREACIÓN */}
          <td>
            <div className="skeleton-bar" style={{ width: "95px" }} />
          </td>

          {/* VENCIMIENTO */}
          <td>
            <div className="skeleton-bar" style={{ width: "95px" }} />
          </td>

          {/* CIERRE */}
          <td>
            <div className="skeleton-bar" style={{ width: "85px" }} />
          </td>

          {/* SLA */}
          <td style={{ textAlign: "center" }}>
            <div
              className="skeleton-bar"
              style={{ width: "70px", margin: "0 auto", borderRadius: 8 }}
            />
          </td>

          {/* ESTADO */}
          <td>
            <div
              className="skeleton-bar"
              style={{ width: "85px", borderRadius: 10 }}
            />
          </td>

          {/* DURACION */}
          <td>
            <div
              className="skeleton-bar"
              style={{ width: "65px", borderRadius: 999 }}
            />
          </td>
        </tr>
      ))}
    </>
  );
}