# TP11 – Reemplazo completo de reservas desde la web

## Descripción

Se amplió la aplicación de reservas del TP10 mediante la incorporación de la funcionalidad de edición completa de reservas desde la interfaz web, utilizando MongoDB como base de datos.

Manteniendo las funcionalidades desarrolladas anteriormente, incluyendo las consultas avanzadas de la API, las operaciones CRUD y las vistas HTML.

## Funcionalidades implementadas

- **Edición de reservas desde la web:** permite modificar los datos de una reserva existente mediante un formulario.
- **Carga de datos existentes:** al ingresar a la opción de edición, el formulario muestra los valores actuales de la reserva.
- **Reemplazo completo:** se reemplazan los siete campos editables de la reserva: estudiante, email, sala, fecha, turno, personas y estado.
- **Persistencia en MongoDB:** los cambios se guardan mediante el método `servicioReservas.reemplazar()`.
- **Redirección al detalle:** después de guardar correctamente, la aplicación redirige al detalle de la reserva modificada.

## Rutas implementadas

| Método | Ruta | Descripción |
|---|---|---|
| `GET` | `/reservas/:id/editar` | Muestra el formulario de edición con los datos actuales. |
| `POST` | `/reservas/:id/editar` | Valida y guarda el reemplazo completo de la reserva. |

La edición se realiza utilizando el ID de la reserva en la URL, sin permitir que el cliente lo modifique desde el formulario.

## Validaciones

Se incorporaron controles para verificar:

- Que todos los campos sean obligatorios.
- Que el email contenga el carácter `@`.
- Que la sala corresponda a una de las opciones permitidas.
- Que el turno sea Mañana, Tarde o Noche.
- Que la cantidad de personas sea un número entero entre 1 y 6.
- Que el estado sea `pendiente` o `confirmada`.
- Que no se reciban campos adicionales ni propiedades no permitidas.

Cuando los datos son incorrectos, se muestra nuevamente el formulario de edición con el mensaje correspondiente y se conservan los valores ingresados.

## Manejo de errores

Se incorporaron controles para distinguir los siguientes casos:

- **400 Bad Request:** cuando el ID no tiene un formato válido o los datos enviados son incorrectos.
- **404 Not Found:** cuando el ID tiene un formato válido, pero la reserva no existe.

## Pruebas realizadas

Se verificó el funcionamiento de:

- Visualización del formulario con los datos existentes.
- Modificación y reemplazo completo de una reserva.
- Validaciones de campos obligatorios y valores permitidos.
- Rechazo de campos adicionales.
- Cancelación de la edición sin modificar la reserva.
- Funcionamiento de la API `PUT` existente.
- Respuestas para IDs inválidos e inexistentes.
- Persistencia de los cambios después de reiniciar el servidor.

## Consideraciones técnicas

La funcionalidad se implementó mediante las rutas de reservas y sus respectivos controladores, reutilizando el método `reemplazar()` del servicio de reservas.

Se utilizó Express para gestionar las solicitudes HTTP, EJS para renderizar el formulario de edición y Mongoose para interactuar con MongoDB.

Se mantuvieron las funcionalidades heredadas del TP10, incluyendo las consultas avanzadas, los filtros, el ordenamiento, la paginación y la API existente.