import { useState, useEffect } from "react";
import ReactDOM from "react-dom";
import { Routes, Route, Navigate, Outlet, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import HomeLayout from "./pages/layouts/HomeLayout";
import Login from "./pages/auth/login";
import Mantenimiento from "./pages/systems/Mantenimiento"; // o la ubicación según tu estructura de carpetas

import LoginAdmin from "./pages/auth/loginAdmin";

import AuthCallback from "./pages/auth/components/AuthCallback"; // <--- Agrega esta importación
import LoginAside from "./pages/auth/components/LoginAside";
import Home, { HomeAside } from "./pages/systems/home/home";
import ResetearContrasena, {
  ResetPasswordAside,
} from "./pages/auth/resetearContrasena";
import FloatingLines from "./components/FloatingLines";
import { DynamicIcon } from "./components/IconCatalog";

// Rutas de los sistemas:

//admin:
import Permisos from "./pages/systems/admin/permisos";
import Sistemas from "./pages/systems/admin/sistemas";
import Dashboard from "./pages/systems/admin/dashboard";

//rrhh:
import Dashboardrrhh from "./pages/systems/rrhh/dashboardRrhh";
import NuevoIngreso from "./pages/systems/rrhh/nuevoIngreso";
import MiFicha from "./pages/systems/rrhh/miFicha";
import Empleados from "./pages/systems/rrhh/empleados";
import Prestaciones from "./pages/systems/rrhh/prestaciones";

//tickets:
import DashboardTickets from "./pages/systems/tickets/dashboardTickets";
import Tickets from "./pages/systems/tickets/tickets";
import Clientes from "./pages/systems/tickets/clientes";
import CrearTicket from "./pages/systems/tickets/crearTicket";

import Guardias from "./pages/systems/tickets/guardias";

//kcs:
import DashboardKcs from "./pages/systems/kcs/dashboard";

//link:
import CrearEnlace from "./pages/systems/drive/crearEnlace";
import MisEnlaces from "./pages/systems/drive/misEnlaces";
import AcortadorUrl from "./pages/systems/drive/acortadorUrl";
import MisUrlsCortas from "./pages/systems/drive/misUrlsCortas";

// Rastreador de navegación para todos los sistemas
const RouteTracker = () => {
  const location = useLocation();

  useEffect(() => {
    // Obtenemos el prefijo de la ruta actual (ej: "/admin", "/rrhh", "/tickets", "/kcs","/drive")
    const currentPath = location.pathname;

    // Si el usuario está fuera de un sistema (ej: /home), limpiamos la bandera de 'dentro del sistema'
    const systemPaths = ["/admin", "/rrhh", "/tickets", "/kcs", "/drive"];
    const activeSystem = systemPaths.find((path) =>
      currentPath.startsWith(path),
    );

    if (!activeSystem) {
      localStorage.setItem("active_system", "none");
    } else {
      localStorage.setItem("active_system", activeSystem);
    }
  }, [location]);

  return null;
};

// Componente Wrapper genérico para la pantalla de carga previa y validación de acceso
const SystemLoaderWrapper = ({ systemName, systemKey, children }) => {
  const sistemas =
    useSelector((state) => state.auth?.user.sistemasOpciones) || [];

  // Buscamos si el usuario tiene asignado este sistema específico
  const currentSystemData = sistemas.find(
    (sys) => sys.sistema.toLowerCase() === systemName.toLowerCase(),
  );

  // SEGURIDAD: Si el usuario no tiene el sistema asignado, lo sacamos a /home de inmediato
  if (!currentSystemData) {
    return <Navigate to="/home" replace />;
  }

  const lastActiveSystem = localStorage.getItem("active_system");
  const loaderSeen =
    localStorage.getItem(`loader_seen_${systemKey}`) === "true";

  const isComingFromOutside = lastActiveSystem !== systemKey;
  const shouldShowLoader = isComingFromOutside || !loaderSeen;

  const [loading, setLoading] = useState(shouldShowLoader);

  const iconName = currentSystemData?.icono || "FiMonitor";
  const systemColor = currentSystemData?.color || "#2f6fed";

  useEffect(() => {
    if (!shouldShowLoader) return;

    localStorage.setItem(`loader_seen_${systemKey}`, "true");
    localStorage.setItem("active_system", systemKey);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, [shouldShowLoader, systemKey]);

  if (loading) {
    const isDarkMode = localStorage.getItem("theme") === "dark";

    return (
      <div className="system-loader-screen relative overflow-hidden">
        {isDarkMode && (
          <div
            style={{
              width: "100%",
              height: "100%",
              position: "absolute",
              top: 0,
              left: 0,
              zIndex: 0,
            }}
          >
            <FloatingLines
              enabledWaves={["top", "middle", "bottom"]}
              lineCount={8}
              lineDistance={8}
              bendRadius={8}
              bendStrength={-2}
              interactive
              parallax={true}
              animationSpeed={1}
              linesGradient={[
                "#F97316",
                "#C2410C",
                "#6f6f6f",
                "#3a3a3a",
                "#0a1628",
              ]}
            />
          </div>
        )}

        <div className="loader-bg-glow glow-1"></div>
        <div className="loader-bg-glow glow-2"></div>

        <div
          className={`loader-card relative z-10 ${
            isDarkMode ? "system-card glass-card" : ""
          }`}
          style={
            isDarkMode
              ? {
                  backgroundColor: "rgba(10, 10, 11, 0.85)",
                  backdropFilter: "blur(20px)",
                  WebkitBackdropFilter: "blur(20px)",
                }
              : undefined
          }
        >
          <div className="loader-icon-container">
            <div className="loader-ring"></div>
            <div className="loader-ring ring-reverse"></div>
            <div className="loader-core-icon_">
              <DynamicIcon
                name={iconName}
                style={{
                  background: systemColor + "42",
                  color: systemColor,
                  fontSize: 42,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: "12px",
                  padding: "10px",
                }}
              />
            </div>
          </div>

          <div className="loader-text-group">
            <span className="loader-badge">Accediendo al entorno</span>
            <h3 className="loader-title">{systemName}</h3>
            <p className="loader-subtitle">
              Cargando módulos y permisos de usuario...
            </p>
          </div>

          <div className="loader-progress-wrapper">
            <div className="loader-progress-bar">
              <div className="loader-progress-fill-animated"></div>
            </div>
            <div className="loader-progress-info">
              <span>Sincronizando</span>
              <span className="loader-status-text">Cargando...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return children;
};

// Componente Guard/Protector de Rutas
const ProtectedRoute = () => {
  const isAuthenticated = useSelector((state) => state.auth?.isAuthenticated);

  if (isAuthenticated) {
    return <Outlet />;
  }

  return <Navigate to="/login" replace />;
};

// Componente para evitar que usuarios ya autenticados entren de nuevo a /login
const PublicOnlyRoute = () => {
  const isAuthenticated = useSelector((state) => state.auth?.isAuthenticated);

  if (isAuthenticated) {
    return <Navigate to="/home" replace />;
  }

  return <Outlet />;
};

function App() {
  const isAuthenticated = useSelector((state) => state.auth?.isAuthenticated);
  const [modalGuardiasAbierto, setModalGuardiasAbierto] = useState(false);
  const [toastGuardia, setToastGuardia] = useState(null);

  const mostrarToastGuardia = (message, type = "success") => {
    setToastGuardia({ message, type });
    setTimeout(() => {
      setToastGuardia(null);
    }, 3000);
  };

  const sistemasInactivo =
    useSelector((state) => state.auth?.user.sistemasOpciones) || [];

  const Inactivos = sistemasInactivo
    .filter((s) => !s.sistema_activo)
    .map((i) => i.ruta_sistema);

  //console.log(Inactivos);

  // 1. Estado inicial del tema leyendo localStorage al montar la app
  const [theme] = useState(() => {
    return localStorage.getItem("theme") || "dark";
  });

  // 2. Sincroniza la clase .dark en <html> o <body> inmediatamente al recargar (F5)
  useEffect(() => {
    const root = document.documentElement; // Cambia a document.body si usas la clase en el body
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  // Escucha el evento global para abrir el modal sin cambiar de ruta
  useEffect(() => {
    const handleAbrirModalGuardias = () => {
      if (isAuthenticated) {
        setModalGuardiasAbierto(true);
      }
    };

    window.addEventListener("abrir-modal-guardias", handleAbrirModalGuardias);
    return () => {
      window.removeEventListener(
        "abrir-modal-guardias",
        handleAbrirModalGuardias,
      );
    };
  }, [isAuthenticated]);

  // Cierra el modal si el usuario cierra sesión
  useEffect(() => {
    if (!isAuthenticated) {
      setModalGuardiasAbierto(false);
    }
  }, [isAuthenticated]);

  // Permite cerrar el modal con Escape
  useEffect(() => {
    if (!modalGuardiasAbierto) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setModalGuardiasAbierto(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [modalGuardiasAbierto]);

  return (
    <>
      <RouteTracker />
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Rutas Públicas (Solo accesibles si NO estás autenticado) */}
        <Route element={<PublicOnlyRoute />}>
          <Route
            element={
              <HomeLayout asideContent={<LoginAside />} showLogout={false} />
            }
          >
            <Route path="/login" element={<Login />} />
            <Route path="/login-1123581321" element={<LoginAdmin />} />
            <Route path="/auth/callback" element={<AuthCallback />} />
          </Route>
        </Route>

        {/* Ruta de restablecer contraseña abierta para procesar el token del correo sin bloqueos */}
        <Route
          element={
            <HomeLayout asideContent={ResetPasswordAside} showLogout={false} />
          }
        >
          <Route path="/resetear-contrasena" element={<ResetearContrasena />} />
        </Route>

        {/* Rutas Protegidas (Solo accesibles si ESTÁS autenticado) */}
        <Route element={<ProtectedRoute />}>
          {/* Vista principal home (Sin pantalla de carga) */}
          <Route
            element={
              <HomeLayout asideContent={<HomeAside />} showLogout={true} />
            }
          >
            <Route path="/home" element={<Home />} />
          </Route>

          {/* RUTA DE MANTENIMIENTO */}
          <Route path="/mantenimiento" element={<Mantenimiento />} />

          {/* Páginas de los sistemas con pantalla de carga */}

          {/* Sistema de Administración General (Obviado de la validación de inactivos) */}
          <Route
            path="/admin"
            element={
              <SystemLoaderWrapper
                systemName="Administración General"
                systemKey="/admin"
              >
                <Outlet /> {/* Permite renderizar las subrutas hijas */}
              </SystemLoaderWrapper>
            }
          >
            {/* Subruta 0: Dashboard */}
            <Route path="dashboard" element={<Dashboard />} />

            {/* Subruta 1: Usuarios y Accesos */}
            <Route path="permisos" element={<Permisos />} />

            {/* Subruta 2: Sistemas */}
            <Route path="sistemas" element={<Sistemas />} />

            {/* Redirección por defecto al entrar solo a /admin */}
            <Route index element={<Navigate to="dashboard" replace />} />
          </Route>

          {/* Sistema de Recursos Humanos */}
          <Route
            path="/rrhh"
            element={
              Inactivos.includes("/rrhh") ? (
                <Navigate to="/mantenimiento" replace />
              ) : (
                <SystemLoaderWrapper
                  systemName="Mi Expediente"
                  systemKey="/rrhh"
                >
                  <Outlet />
                </SystemLoaderWrapper>
              )
            }
          >
            {/* Subruta 0: Dashboard */}
            <Route path="dashboard" element={<Dashboardrrhh />} />

            {/* Subruta 1: Empleados */}
            <Route path="empleados" element={<Empleados />} />

            {/* Subruta 2: Nuevo Ingreso */}
            <Route path="nuevo-ingreso" element={<NuevoIngreso />} />

            {/* Subruta 3: Mi Ficha */}
            <Route path="miFicha" element={<MiFicha />} />

            {/* Subruta 4: Prestaciones Sociales */}
            <Route path="prestaciones-sociales" element={<Prestaciones />} />

            {/* Redirección por defecto al entrar solo a /rrhh */}
            <Route index element={<Navigate to="dashboard" replace />} />
          </Route>

          {/* Sistema de Tickets */}
          <Route
            path="/tickets"
            element={
              Inactivos.includes("/tickets") ? (
                <Navigate to="/mantenimiento" replace />
              ) : (
                <SystemLoaderWrapper systemName="Tickets" systemKey="/tickets">
                  <Outlet />
                </SystemLoaderWrapper>
              )
            }
          >
            {/* Subruta 0: Dashboard */}
            <Route path="dashboard" element={<DashboardTickets />} />

            {/* Subruta 1: Casos / Tickets */}
            <Route path="tickets" element={<Tickets />} />

            {/* Subruta 2: Seguimiento */}

            {/* Subruta 3: Clientes */}
            <Route path="clientes" element={<Clientes />} />

            {/* Subruta 5: Crear Ticket */}
            <Route path="crear" element={<CrearTicket />} />

            {/* Redirección por defecto al entrar solo a /tickets */}
            <Route index element={<Navigate to="dashboard" replace />} />
          </Route>

          {/* Sistema de Merco Link */}
          <Route
            path="/link"
            element={
              Inactivos.includes("/link") ? (
                <Navigate to="/mantenimiento" replace />
              ) : (
                <SystemLoaderWrapper systemName="Merco link" systemKey="/link">
                  <Outlet />
                </SystemLoaderWrapper>
              )
            }
          >
            {/* Subruta 0: Crear Enlace */}
            <Route path="crear-enlace" element={<CrearEnlace />} />

            {/* Subruta 1: Mis enlaces */}
            <Route path="mis-enlaces" element={<MisEnlaces />} />

            {/* Subruta 2: Acortador URL */}
            <Route path="acortar-url" element={<AcortadorUrl />} />

            {/* Subruta 3: Mis URL Cortas */}
            <Route path="mis-urls-cortas" element={<MisUrlsCortas />} />

            {/* Redirección por defecto al entrar solo a /merco-drive */}
            <Route index element={<Navigate to="crear-enlace" replace />} />
          </Route>

          {/* Sistema de Base de Conocimiento (KCS) */}
          <Route
            path="/kcs"
            element={
              Inactivos.includes("/kcs") ? (
                <Navigate to="/mantenimiento" replace />
              ) : (
                <SystemLoaderWrapper
                  systemName="Base de Conocimiento"
                  systemKey="/kcs"
                >
                  <Outlet />
                </SystemLoaderWrapper>
              )
            }
          >
            {/* Subruta 0: Dashboard */}
            <Route path="dashboard" element={<DashboardKcs />} />

            {/* Redirección por defecto al entrar solo a /rrhh */}
            <Route index element={<Navigate to="dashboard" replace />} />
          </Route>
        </Route>

        {/* CUALQUIER OTRA RUTA: Redirige al login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>

      {/* Esto lo llamo en Sidebar.jsx */}
      {modalGuardiasAbierto &&
        ReactDOM.createPortal(
          <div
            onClick={() => setModalGuardiasAbierto(false)}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100vw",
              height: "100vh",
              background: "rgba(0,0,0,0.5)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 100000,
              backdropFilter: "blur(4px)",
            }}
          >
            <div
              className="ma-modal"
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "90%",
                maxWidth: 640,
                maxHeight: "90vh",
                overflowY: "auto",
                background: "var(--merco-surface)",
                padding: 24,
                borderRadius: 10,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 16,
                }}
              >
                <h3 style={{ margin: 0 }}>Guardias</h3>
                <button
                  type="button"
                  className="btn-icon"
                  onClick={() => setModalGuardiasAbierto(false)}
                  title="Cerrar"
                >
                  <DynamicIcon name="FiX" />
                </button>
              </div>

              <Guardias
                onClose={() => setModalGuardiasAbierto(false)}
                onShowToast={mostrarToastGuardia}
              />

              <div
                style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}
              >
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setModalGuardiasAbierto(false)}
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>,
          document.body,
        )}

      {toastGuardia &&
        ReactDOM.createPortal(
          <div
            style={{
              position: "fixed",
              bottom: 24,
              right: 24,
              zIndex: 100001,
              padding: "12px 20px",
              borderRadius: 8,
              background:
                toastGuardia.type === "success" ? "#10b981" : "#ef4444",
              color: "#fff",
              fontWeight: 500,
              fontSize: 13,
            }}
          >
            {toastGuardia.message}
          </div>,
          document.body,
        )}
    </>
  );
}

export default App;