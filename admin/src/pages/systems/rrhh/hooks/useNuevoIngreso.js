import { useState, useEffect } from "react";

export const useNuevoIngreso = () => {
  const [activeTab, setActiveTab] = useState("identificacion");
  const [errors, setErrors] = useState({});

  // Detector de tema en tiempo real
  const [isDarkMode, setIsDarkMode] = useState(
    () =>
      document.documentElement.classList.contains("dark") ||
      document.body.classList.contains("dark")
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

  // Estado principal del formulario
  const [form, setForm] = useState({
    id: "",
    // Datos Personales
    nombre: "",
    apellido: "",
    cedula: "",
    f_nacimiento: "",
    genero: "",
    correo: "",
    correoPersonal: "",
    tlf_celular: "",
    tlf_contacto: "",
    direccion: "",

    // Información Académica Dinámica
    estudios: [],

    // Cargas Familiares Dinámicas
    cargas_familiares: [],

    // Documentos Legales (Booleans)
    doc_cedula: false,
    doc_rif: false,
    doc_titulo: false,
    doc_cursos: false,
    doc_constancias: false,
  });

  const [adjuntos, setAdjuntos] = useState({
    cedula: null,
    rif: null,
    titulo: null,
    cursos: null,
    constancias: null,
  });

  // Manejo de cambios estándar
  const handleChange = (e) => {
    const { id, value, name, type, checked } = e.target;
    const fieldId = id || name;
    const val = type === "checkbox" ? checked : value;

    setForm((prev) => {
      const updated = { ...prev, [fieldId]: val };
      if (errors[fieldId]) {
        setErrors((prevErr) => ({ ...prevErr, [fieldId]: null }));
      }
      return updated;
    });
  };

  // Funciones para gestionar Información Académica Dinámica
  const handleAddEstudio = () => {
    setForm((prev) => ({
      ...prev,
      estudios: [
        ...prev.estudios,
        { universidad: "", titulo_obtenido: "", estado: "Culminado", horario: "" },
      ],
    }));
  };

  const handleRemoveEstudio = (index) => {
    setForm((prev) => ({
      ...prev,
      estudios: prev.estudios.filter((_, i) => i !== index),
    }));
  };

  const handleEstudioChange = (index, field, value) => {
    setForm((prev) => {
      const nuevosEstudios = [...prev.estudios];
      nuevosEstudios[index] = { ...nuevosEstudios[index], [field]: value };
      return { ...prev, estudios: nuevosEstudios };
    });
  };

  // Funciones para gestionar Cargas Familiares Dinámicas
  const handleAddCargaFamiliar = () => {
    setForm((prev) => ({
      ...prev,
      cargas_familiares: [
        ...prev.cargas_familiares,
        { nombre: "", apellido: "", cedula: "", f_nacimiento: "", parentesco: "" },
      ],
    }));
  };

  const handleRemoveCargaFamiliar = (index) => {
    setForm((prev) => ({
      ...prev,
      cargas_familiares: prev.cargas_familiares.filter((_, i) => i !== index),
    }));
  };

  const handleCargaFamiliarChange = (index, field, value) => {
    setForm((prev) => {
      const nuevasCargas = [...prev.cargas_familiares];
      nuevasCargas[index] = { ...nuevasCargas[index], [field]: value };
      return { ...prev, cargas_familiares: nuevasCargas };
    });
  };

  // Carga de archivos por tipo de documento + estado booleano
  const handleFileUpload = (docKey, file) => {
    setAdjuntos((prev) => ({ ...prev, [docKey]: file }));
    setForm((prev) => ({ ...prev, [`doc_${docKey}`]: Boolean(file) }));
  };

  const handleFileRemove = (docKey) => {
    setAdjuntos((prev) => ({ ...prev, [docKey]: null }));
    setForm((prev) => ({ ...prev, [`doc_${docKey}`]: false }));
  };

  // Validaciones de campos obligatorios
  const validateForm = () => {
    const newErrors = {};

    if (!form.nombre.trim()) newErrors.nombre = "El nombre es obligatorio.";
    if (!form.apellido.trim()) newErrors.apellido = "El apellido es obligatorio.";
    if (!form.cedula.trim()) newErrors.cedula = "La cédula es obligatoria.";
    if (!form.f_nacimiento) newErrors.f_nacimiento = "Fecha requerida.";
    if (!form.genero) newErrors.genero = "Seleccione un género.";
    if (!form.correo.trim()) {
      newErrors.correo = "El correo es obligatorio.";
    } else if (!/\S+@\S+\.\S+/.test(form.correo)) {
      newErrors.correo = "Correo inválido.";
    }

    /*if (!form.correoPersonal.trim()) {
      newErrors.correoPersonal = "El correo personal es obligatorio.";
    } else if (!/\S+@\S+\.\S+/.test(form.correoPersonal)) {
      newErrors.correoPersonal = "correo personal inválido.";
    }*/




    if (!form.tlf_celular.trim()) newErrors.tlf_celular = "Celular obligatorio.";
    if (!form.direccion.trim()) newErrors.direccion = "La dirección es obligatoria.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const alertas = [];
  if (!form.doc_cedula) {
    alertas.push("Falta adjuntar el soporte de Cédula de Identidad.");
  }
  

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    if (!validateForm()) {
      if (!form.nombre || !form.apellido || !form.cedula || !form.correo || !form.genero || !form.f_nacimiento || !form.tlf_celular) {
        setActiveTab("identificacion");
      }
      alert("Por favor corrija los errores de validación antes de continuar.");
      return;
    }
    alert("Expediente guardado exitosamente.");
    console.log("Datos Guardados de la Ficha:", { form, adjuntos });
  };

  return {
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
  };
};

