const mongoose = require("mongoose");
const servicioReservas = require("../servicios/reservas");

const listarReservas = async (req, res, next) => {
  try {
    const reservas = await servicioReservas.obtenerTodas();

    res.render("reservas/lista", {
      title: "Reservas",
      reservas,
    });
  } catch (error) {
    next(error);
  }
};

const mostrarFormulario = (req, res) => {
  res.render("reservas/nueva", {
    title: "Nueva reserva",
    error: null,
    valores: {},
  });
};

const mostrarDetalle = async (req, res, next) => {
  try {
    const reserva = await servicioReservas.obtenerPorId(req.params.id);

    if (!reserva) {
      return res.status(404).render("no-encontrado", {
        titulo: "Reserva no encontrada",
        mensaje: "La reserva solicitada no existe.",
      });
    }

    res.render("reservas/detalle", {
      title: "Detalle de reserva",
      reserva,
    });
  } catch (error) {
    next(error);
  }
};

const mostrarFormularioEdicion = async (req, res, next) => {
  try {
    const id = req.params.id;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).render("no-encontrado", {
        titulo: "ID inválido",
        mensaje: "El ID de la reserva no es válido.",
      });
    }

    const reserva = await servicioReservas.obtenerPorId(id);

    if (!reserva) {
      return res.status(404).render("no-encontrado", {
        titulo: "Reserva no encontrada",
        mensaje: "La reserva solicitada no existe.",
      });
    }

    res.render("reservas/editar", {
      title: "Editar reserva",
      error: null,
      reserva,
    });
  } catch (error) {
    next(error);
  }
};

const crearReserva = async (req, res, next) => {
  try {
    await servicioReservas.crear(req.reservaValidada);

    res.redirect("/reservas");
  } catch (error) {
    next(error);
  }
};

const editarReserva = async (req, res, next) => {
  const id = req.params.id;

  const valores = {
    estudiante: req.body.estudiante,
    email: req.body.email,
    sala: req.body.sala,
    fecha: req.body.fecha,
    turno: req.body.turno,
    personas: req.body.personas,
    estado: req.body.estado,
  };

  const camposPermitidos = [
    "estudiante",
    "email",
    "sala",
    "fecha",
    "turno",
    "personas",
    "estado",
  ];

  try {
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).render("no-encontrado", {
        titulo: "ID inválido",
        mensaje: "El ID de la reserva no es válido.",
      });
    }

    const reserva = await servicioReservas.obtenerPorId(id);

    if (!reserva) {
      return res.status(404).render("no-encontrado", {
        titulo: "Reserva no encontrada",
        mensaje: "La reserva solicitada no existe.",
      });
    }

    const camposRecibidos = Object.keys(req.body);

    const hayCamposExtra = camposRecibidos.some(
      (campo) => !camposPermitidos.includes(campo),
    );

    const personas = Number(valores.personas);

    let error = null;

    if (camposRecibidos.length !== camposPermitidos.length || hayCamposExtra) {
      error = "Se recibieron campos incorrectos.";
    } else if (
      !valores.estudiante?.trim() ||
      !valores.email?.trim() ||
      !valores.sala?.trim() ||
      !valores.fecha?.trim() ||
      !valores.turno?.trim() ||
      !String(valores.personas ?? "").trim() ||
      !valores.estado?.trim()
    ) {
      error = "Todos los campos son obligatorios.";
    } else if (!valores.email.includes("@")) {
      error = "El email debe contener @.";
    } else if (
      !servicioReservas.obtenerSalasPermitidas().includes(valores.sala)
    ) {
      error = "La sala seleccionada no es válida.";
    } else if (!["Mañana", "Tarde", "Noche"].includes(valores.turno)) {
      error = "El turno seleccionado no es válido.";
    } else if (
      !Number.isFinite(personas) ||
      !Number.isInteger(personas) ||
      personas < 1 ||
      personas > 6
    ) {
      error = "La cantidad de personas debe ser un entero entre 1 y 6.";
    } else if (!["pendiente", "confirmada"].includes(valores.estado)) {
      error = "El estado seleccionado no es válido.";
    }

    if (error) {
      return res.status(400).render("reservas/editar", {
        title: "Editar reserva",
        error,
        reserva: {
          ...valores,
          id,
        },
      });
    }

    const datos = {
      estudiante: valores.estudiante.trim(),
      email: valores.email.trim(),
      sala: valores.sala.trim(),
      fecha: valores.fecha.trim(),
      turno: valores.turno.trim(),
      personas,
      estado: valores.estado.trim(),
    };

    res.locals.edicionReserva = {
      id,
      valores,
    };

    await servicioReservas.reemplazar(id, datos);

    res.redirect(303, `/reservas/${id}`);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listarReservas,
  mostrarFormulario,
  mostrarDetalle,
  mostrarFormularioEdicion,
  crearReserva,
  editarReserva,
};
