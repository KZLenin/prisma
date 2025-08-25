import express from "express";
import {
  loginRecepcionista,
  registrarEquipo,
  cambiarEstado,
  listarEquipos,
  generarReporte,
  notificarAreaTecnica,
  editarIngreso
} from "../controllers/recepcion-controller.js";

const router = express.Router();

// Login
router.post("/login", loginRecepcionista);

// Registro de equipo
router.post("/equipos", registrarEquipo);

// Cambiar estado
router.put("/equipos/:id/estado", cambiarEstado);

// Listar
router.get("/equipos", listarEquipos);

// Generar reporte
router.get("/equipos/:id/reporte", generarReporte);

// Notificar área técnica
router.post("/equipos/:id/notificar", notificarAreaTecnica);

// Editar ingreso
router.put("/equipos/:id", editarIngreso);

export default router;
