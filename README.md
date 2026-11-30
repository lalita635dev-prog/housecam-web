# HouseCam Web

Sitio público e informativo de HouseCam. Proyecto estático independiente, preparado para GitHub Pages.

## Archivos

- `index.html`: estructura y contenido.
- `styles.css`: estilos, diseño responsive y animaciones.
- `script.js`: menú móvil, año del footer y apariciones al hacer scroll.
- `assets/housecam-logo.png`: marca utilizada por HouseCam.

## Probar localmente

Abrí `index.html` directamente en el navegador o ejecutá un servidor estático desde esta carpeta, por ejemplo:

```bash
python -m http.server 8000
```

Luego ingresá a `http://localhost:8000`.

## Publicar en GitHub Pages

1. Creá un repositorio público nuevo, por ejemplo `housecam-web`.
2. Subí el contenido de esta carpeta a la raíz del repositorio (no la carpeta contenedora).
3. En GitHub, ingresá a **Settings → Pages**.
4. En **Build and deployment**, seleccioná **Deploy from a branch**.
5. Elegí la rama `main` y la carpeta `/(root)`, y guardá.
6. GitHub Pages publicará el sitio en la URL que indique esa sección.

No requiere Node.js, backend, variables de entorno ni proceso de compilación.
