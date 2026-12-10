# Parcial DevOps

Aplicación React/Vite en `mi-app`. GitHub Actions comprueba el código en `dev` y `main`, publica una imagen en Docker Hub y despliega `main` en Oracle Cloud Infrastructure (OCI).

## Desarrollo local

```bash
cd mi-app
npm ci
npm run lint
npm run build
npm test
```

Para probar la imagen: `docker build -t parcial:local mi-app` y `docker run --rm -p 8080:80 parcial:local`. Página: `http://localhost:8080`; salud: `http://localhost:8080/health`.

## Configuración necesaria

Crear la rama `dev` y configurar `OCI_HOST` como Actions variable (para mostrar la IP pública en el resumen) y estos Actions secrets:

| Secreto | Valor |
| --- | --- |
| `DOCKERHUB_USERNAME` | Usuario de Docker Hub con permiso de publicar `parcial` |
| `DOCKERHUB_TOKEN` | Access token de Docker Hub |
| `OCI_HOST` (variable) | IP pública de la VM de OCI |
| `OCI_USER` | Usuario SSH de la VM (`ubuntu` u `opc`) |
| `OCI_SSH_KEY` | Clave SSH privada autorizada en la VM |

La VM requiere Docker con Compose y acceso a SSH y TCP 80 en las reglas de OCI y el firewall. El usuario SSH debe poder ejecutar `sudo docker` sin contraseña interactiva. La imagen en Docker Hub debe ser pública para su descarga sin autenticación.

Un push a `dev` publica las etiquetas `dev` y SHA. Un push a `main` publica `latest` y SHA, copia `docker-compose.yml` a `~/app`, despliega la etiqueta SHA y comprueba `http://IP_PUBLICA/health`. El job `deploy` muestra la IP y el resultado en su resumen. Los pull requests ejecutan lint, build y test.

El despliegue real requiere una VM y secretos válidos. No se incluyen credenciales en el repositorio.
