const express = require("express");

const {
  listarReservas,
  mostrarFormulario,
  mostrarDetalle,
  mostrarFormularioEdicion,
  crearReserva,
  editarReserva,
} = require("../controladores/reservas");

const {
  prepararAreaReservas,
  validarReserva,
} = require("../middleware/reservas");

const reservasRouter = express.Router();

reservasRouter.use(prepararAreaReservas);

reservasRouter.get("/", listarReservas);
reservasRouter.get("/nueva", mostrarFormulario);
reservasRouter.get("/:id/editar", mostrarFormularioEdicion);
reservasRouter.get("/:id", mostrarDetalle);
reservasRouter.post("/", validarReserva, crearReserva);
reservasRouter.post("/:id/editar", editarReserva);

module.exports = reservasRouter;
