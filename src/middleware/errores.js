function manejarErrores(error, req, res, next) {
  // Evitar que Express intente responder nuevamente.
  if (res.headersSent) {
    return next(error);
  }

  const esApi = req.originalUrl.startsWith("/api/");

  // Detectar JSON mal formado.
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    if (esApi) {
      return res.status(400).json({
        error: "El cuerpo de la solicitud contiene JSON inválido.",
      });
    }

    return res.status(400).render("no-encontrado", {
      titulo: "Solicitud inválida",
      mensaje: "Los datos enviados no tienen un formato válido.",
    });
  }

  // Recuperar el formulario de edición si MongoDB rechaza los datos.
  if (
    !esApi &&
    req.method === "POST" &&
    res.locals.edicionReserva &&
    error.name === "ValidationError"
  ) {
    return res.status(400).render("reservas/editar", {
      title: "Editar reserva",
      error: "Los datos ingresados no cumplen con las validaciones.",
      reserva: {
        ...res.locals.edicionReserva.valores,
        id: res.locals.edicionReserva.id,
      },
    });
  }

  if (esApi) {
    return res.status(500).json({
      error: "Ocurrió un error interno del servidor.",
    });
  }

  return res.status(500).render("no-encontrado", {
    titulo: "Error del servidor",
    mensaje:
      "Ocurrió un problema al procesar la solicitud. Intentá nuevamente.",
  });
}

module.exports = manejarErrores;
