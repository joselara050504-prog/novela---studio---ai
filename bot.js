 const NOVELA_BOT = {
  nombre: "NOVELA BOT",
  version: "1.0",
  estado: "Activo",

  proyectos: [],

  crearProyecto(titulo, escenas) {
    const proyecto = {
      id: Date.now(),
      titulo,
      escenas,
      estado: "En producción",
      fecha: new Date().toISOString()
    };

    this.proyectos.push(proyecto);
    return proyecto;
  },

  listarProyectos() {
    return this.proyectos;
  },

  estadoDelBot() {
    return {
      nombre: this.nombre,
      estado: this.estado,
      proyectos: this.proyectos.length
    };
  }
};

if (typeof module !== "undefined") {
  module.exports = NOVELA_BOT;
}
