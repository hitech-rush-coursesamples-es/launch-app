# Release Day — aplicación inicial del módulo 6

Aplicación Node.js del curso Docker 2026: una página con un saludo y un contador de visitas.

- **Puerto:** 3000.
- **Rutas:** `/` — el saludo y el número de visitas; `/crash` — termina el proceso con código 1 (para experimentar con la política de reinicio).
- **Datos:** el contador se guarda en `/data/counter.txt`; monta un volumen con nombre en `/data` o el contador desaparecerá junto con el contenedor.
- **Construcción de la imagen:** `.github/workflows/build.yml` — se ejecuta con un tag de git `v*` y construye la imagen para `linux/amd64` y `linux/arm64`. Antes de tu primer tag, escribe en la entrada `images` tu espacio de nombres de Docker Hub y crea los secretos `DOCKERHUB_USERNAME` y `DOCKERHUB_TOKEN` en la configuración de tu repositorio.

Ejecutar sin Docker Hub:

```bash
docker build -t app:dev .
docker run -d -p 8080:3000 -v data:/data --name app app:dev
```
