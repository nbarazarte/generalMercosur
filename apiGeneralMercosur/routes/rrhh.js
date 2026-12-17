const dotenv = require("dotenv");
dotenv.config({ path: "../.env" });
const express = require("express");
const router = express.Router();
const pool = require("../db");
const verificarClienteFrontend = require("../middlewares/autenticarToken");
const verificarSesion = require("../middlewares/verificarSesion");
const upload = require("../middlewares/multerConfig"); // Importamos multerConfig para la subida de archivos

// 🔒 Doble capa de seguridad global
router.use(verificarClienteFrontend);
router.use(verificarSesion);

// Endpoint de prueba básico (GET)
router.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "Endpoint de prueba del módulo de RRHH funcionando correctamente.",
  });
});

// Endpoint de prueba con soporte para subida interna de archivos (POST)
router.post(
  "/test-upload",
  upload.fields([
    { name: "constancia", maxCount: 1 },
    { name: "cedula", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const constancia = req.files && req.files["constancia"] ? req.files["constancia"][0] : null;
      const cedula = req.files && req.files["cedula"] ? req.files["cedula"][0] : null;
      const { nombre, cargo } = req.body;

      res.status(200).json({
        success: true,
        message: "Archivos y datos de RRHH recibidos con éxito (prueba interna).",
        data: {
          nombre: nombre || "Sin nombre",
          cargo: cargo || "Sin cargo",
          archivos: {
            constancia: constancia ? `/var/www/uploads/${constancia.filename}` : null,
            cedula: cedula ? `/var/www/uploads/${cedula.filename}` : null,
          },
        },
      });
    } catch (err) {
      console.error("Error en test-upload de rrhh:", err.message);
      res.status(500).json({ error: "Error interno al procesar los archivos." });
    }
  }
);




// POST /guardar-usuario
router.post("/guardar-usuario", upload.none(), async (req, res) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const {
      cedula,
      nombre,
      apellido,
      f_nacimiento,
      genero,
      correo,
      correoPersonal,
      tlf_celular,
      tlf_contacto,
      direccion,
      //departamento_id
    } = req.body;

    console.log({
      cedula,
       nombre,
      apellido,
      f_nacimiento,
      genero,
      correo,
      correoPersonal,
      tlf_celular,
      tlf_contacto,
      direccion,
      //departamento_id 
    })


    /*  // Mapear género a ID numérico
     let genero_id = null;
     if (genero === "Masculino") genero_id = 1;
     else if (genero === "Femenino") genero_id = 2;
     else if (genero === "Otro") genero_id = 3;
 
     // Departamento por defecto (1) si no se envía uno
     const idDepartamentoFinal = departamento_id ? Number(departamento_id) : 1;
 
     // Inserción directa en public.tbl_usuarios
     const queryUsuario = `
       INSERT INTO public.tbl_usuarios (
         departamento_id,
         str_cedula,
         str_nombre,
         str_apellido,
         str_email,
         dmt_fecha_nacimiento,
         str_direccion,
         str_telefono,
         str_contacto_emergencia,
         str_email_personal,
         genero_id,
         bol_activo,
         created_at,
         updated_at
       ) VALUES (
         $1, $2, $3, $4, $5, $6, $7, $8, $9, ARRAY[$10]::varchar[], $11, true, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP
       ) RETURNING id;
     `;
 
     const userValues = [
       idDepartamentoFinal,
       cedula,
       nombre,
       apellido,
       correo,
       f_nacimiento || null,
       direccion,
       tlf_celular,
       tlf_contacto || null,
       correoPersonal || null,
       genero_id
     ];
 
     const result = await client.query(queryUsuario, userValues);
     await client.query("COMMIT");
 
     res.status(201).json({
       success: true,
       message: "Usuario guardado exitosamente.",
       usuario_id: result.rows[0].id
     }); */



  } catch (err) {
    await client.query("ROLLBACK");
    console.error("Error al insertar usuario en tbl_usuarios:", err);

    if (err.code === "23505") {
      return res.status(400).json({
        success: false,
        error: "La cédula o el correo electrónico ya se encuentran registrados."
      });
    }

    res.status(500).json({
      success: false,
      error: "Error interno al guardar los datos personales."
    });
  } finally {
    client.release();
  }
});

module.exports = router;