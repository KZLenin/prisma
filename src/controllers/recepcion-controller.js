import { PrismaClient } from "@prisma/client";
import { v4 as uuidv4 } from "uuid";

const prisma = new PrismaClient();

// 1. Login Recepcionista (simplificado)
export const loginRecepcionista = async (req, res) => {
  try {
    const { email } = req.body;
    const recepcionista = await prisma.recepcion.findUnique({ where: { email } });
    if (!recepcionista) return res.status(404).json({ msg: "Recepcionista no encontrado" });

    // Aquí podrías agregar matchPassword si guardas hash
    res.json({ message: `Recepcionista ${email} ha iniciado sesión.` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 2. Registrar entrada de equipo
export const registrarEquipo = async (req, res) => {
  try {
    const { clienteId, descripcion, numeroSerie } = req.body;
    const numeroOrden = uuidv4(); // genera número de orden único

    const equipo = await prisma.equipo.create({
      data: {
        clienteId: parseInt(clienteId),
        descripcion,
        numeroSerie,
        numeroOrden,
        estado: "INGRESADO"
        // documentos e imagenes puedes agregarlas en tablas relacionadas luego
      },
      include: {
        cliente: true
      }
    });

    res.status(201).json({ message: "Equipo registrado con éxito", equipo });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 3. Cambiar estado
export const cambiarEstado = async (req, res) => {
  try {
    const { id } = req.params;
    const { estado } = req.body;

    const equipo = await prisma.equipo.update({
      where: { id: parseInt(id) },
      data: { estado }
    });

    res.json({ message: "Estado actualizado", equipo });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 4. Listar equipos
export const listarEquipos = async (req, res) => {
  try {
    const equipos = await prisma.equipo.findMany({
      include: { cliente: true, documentos: true, imagenes: true }
    });
    res.json(equipos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 5. Generar reporte
export const generarReporte = async (req, res) => {
  try {
    const { id } = req.params;
    const equipo = await prisma.equipo.findUnique({
      where: { id: parseInt(id) },
      include: { cliente: true }
    });

    if (!equipo) return res.status(404).json({ error: "Equipo no encontrado" });

    res.json({
      reporte: {
        numeroOrden: equipo.numeroOrden,
        cliente: equipo.cliente.nombre + " " + equipo.cliente.apellido,
        descripcion: equipo.descripcion,
        fechaIngreso: equipo.fechaIngreso,
        estado: equipo.estado
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 6. Notificar área técnica (ejemplo simple)
export const notificarAreaTecnica = async (req, res) => {
  try {
    const { id } = req.params;
    const equipo = await prisma.equipo.findUnique({ where: { id: parseInt(id) } });

    if (!equipo) return res.status(404).json({ error: "Equipo no encontrado" });

    res.json({ message: `Área técnica notificada para el equipo ${equipo.numeroOrden}` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 7. Editar ingreso
export const editarIngreso = async (req, res) => {
  try {
    const { id } = req.params;
    const data = req.body;

    const equipo = await prisma.equipo.update({
      where: { id: parseInt(id) },
      data
    });

    res.json({ message: "Ingreso editado correctamente", equipo });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
