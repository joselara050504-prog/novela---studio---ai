const express = require("express");
const cors = require("cors");
const bot = require("./bot");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    programa: "NOVELA STUDIO AI",
    bot: "NOVELA BOT",
    estado: "Servidor funcionando"
  });
});

app.get("/bot/estado", (req, res) => {
  res.json(bot.estadoDelBot());
});

app.post("/bot/proyecto", (req, res) => {
  const { titulo, escenas } = req.body;

  if (!titulo || !Array.isArray(escenas)) {
    return res.status(400).json({
      error: "Faltan datos del proyecto"
    });
  }

  const proyecto = bot.crearProyecto(titulo, escenas);

  res.json({
    mensaje: "Proyecto creado",
    proyecto
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`NOVELA STUDIO AI funcionando en puerto ${PORT}`);
});
