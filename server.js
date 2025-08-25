import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";

import recepcionRouter from "./src/routers/recepcion-router.js";

dotenv.config();
const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// Tus rutas
app.use("/api/recepcion", recepcionRouter);

app.get("/", (req, res) => {
  res.send("API funcionando con Express + Prisma + MySQL 🚀");
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
