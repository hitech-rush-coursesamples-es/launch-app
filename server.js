// Aplicación inicial del módulo 6: una página con el texto de la versión y un contador de visitas en el volumen /data.
// La ruta /crash termina el proceso con código 1 — para experimentar con la política de reinicio (nivel 47).
const http = require("http");
const fs = require("fs");

const PORT = 3000;
const file = "/data/counter.txt";
const greeting = "¡Hola desde Release Day!";

function readCount() {
  if (!fs.existsSync(file)) {
    return 0;
  }
  return Number(fs.readFileSync(file, "utf8")) || 0;
}

// Sin permiso de escritura en el volumen, la aplicación no tiene por qué seguir: salimos con código 1 y la política de reinicio la volverá a levantar
try {
  fs.writeFileSync(file, String(readCount()));
} catch (err) {
  console.log("No se puede escribir el contador: " + err.code + " " + file);
  process.exit(1);
}

http.createServer((req, res) => {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  if (req.url === "/crash") {
    console.log("Ruta /crash: el proceso termina con código 1");
    res.end("Fallo a petición\n");
    setTimeout(() => process.exit(1), 50);
    return;
  }
  const count = readCount() + 1;
  fs.writeFileSync(file, String(count));
  res.end(greeting + " Visitas: " + count + "\n");
}).listen(PORT, () => {
  console.log("La aplicación escucha en el puerto " + PORT);
});
