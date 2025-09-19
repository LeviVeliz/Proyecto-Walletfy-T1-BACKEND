import express from "express";
import { randomUUID } from "crypto";

const app = express();
app.use(express.json());

const PORT = 3030;
let events = [];

app.post("/api/events", (req, res) => {
  const { nombre, descripcion, cantidad, fecha, tipo, adjunto } = req.body;

  if (!nombre || !cantidad || !fecha || !tipo) {
    return res.status(400).json({ code: "PF", message: "Campos obligatorios faltantes" });
  }
  const newEvent = {
    id: randomUUID(),
    nombre,
    descripcion: descripcion || "",
    cantidad: Number(cantidad),
    fecha,
    tipo,
    adjunto: adjunto || ""
  };

  events.push(newEvent);
  res.status(201).json({ code: "OK", message: "Evento creado", data: newEvent });
});

app.get("/api/events", (req, res) => {
  res.json({ code: "OK", data: events });
});

app.get("/api/events/:id", (req, res) => {
  const event = events.find(e => e.id === req.params.id);
  if (!event) return res.status(404).json({ code: "NF", message: "Evento no encontrado" });
  res.json({ code: "OK", data: event });
});

app.put("/api/events/:id", (req, res) => {
  const index = events.findIndex(e => e.id === req.params.id);
  if (index === -1) return res.status(404).json({ code: "NF", message: "Evento no encontrado" });
  const { nombre, descripcion, cantidad, fecha, tipo, adjunto } = req.body;
  if (nombre) events[index].nombre = nombre;
  if (descripcion) events[index].descripcion = descripcion;
  if (cantidad) events[index].cantidad = Number(cantidad);
  if (fecha) events[index].fecha = fecha;
  if (tipo) events[index].tipo = tipo;
  if (adjunto) events[index].adjunto = adjunto;

  res.json({ code: "OK", message: "Evento actualizado", data: events[index] });
});

app.delete("/api/events/:id", (req, res) => {
  const index = events.findIndex(e => e.id === req.params.id);
  if (index === -1) return res.status(404).json({ code: "NF", message: "Evento no encontrado" });

  const deleted = events.splice(index, 1);
  res.json({ code: "OK", message: "Evento eliminado", data: deleted[0] });
});

app.listen(PORT, () => console.log(`Servidor escuchando en http://localhost:${PORT}`));
