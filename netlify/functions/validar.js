exports.handler = async (event) => {
  const { clave, modalidad } = JSON.parse(event.body || "{}");

  const lista = modalidad === "En Vivo"
    ? (process.env.CLAVES_EN_VIVO || "")
    : (process.env.CLAVES_SOLO_APP || "");

  const alumnos = {};
  lista.split(",").forEach(par => {
    const [codigo, nombre] = par.split(":");
    if (codigo && nombre) alumnos[codigo.trim()] = nombre.trim();
  });

  const nombre = alumnos[(clave || "").trim()];

  return {
    statusCode: 200,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(nombre ? { ok: true, nombre } : { ok: false })
  };
};