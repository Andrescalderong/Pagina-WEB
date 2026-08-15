# Página web — Andrés Calderón

Sitio personal estático: perfil profesional, portafolio técnico y CV en una sola
página. Sin frameworks, sin dependencias externas y sin paso de compilación.

**Producción:** https://andrescalderon.netlify.app

---

## Estructura

```
.
├── index.html          # Página completa (hero, perfil, áreas, proyectos, CV, contacto)
├── 404.html            # Página de error
├── assets/
│   ├── styles.css      # Estilos, tokens de tema claro/oscuro e impresión
│   ├── script.js       # Menú móvil, cambio de tema, animaciones, exportar CV
│   └── og-image.png    # Vista previa al compartir en redes (1200×630)
├── netlify.toml        # Configuración y cabeceras de seguridad de Netlify
├── robots.txt
├── sitemap.xml
└── .github/workflows/
    └── deploy-pages.yml   # Publicación automática en GitHub Pages
```

## Ver el sitio en local

No requiere instalación. Basta con abrir `index.html` en el navegador, o
levantar un servidor local para que las rutas se comporten como en producción:

```bash
python3 -m http.server 8000
# luego abre http://localhost:8000
```

## Publicación

El sitio se publica en dos destinos a la vez. Ambos se disparan con un push a `main`.

### Netlify (principal)

El proyecto `andrescalderon` ya existe en Netlify, pero **hoy se actualiza a mano**
(arrastrando archivos). Para automatizarlo, una sola vez:

1. Netlify → proyecto `andrescalderon` → **Site configuration → Build & deploy → Link repository**
2. Elige este repositorio y la rama `main`
3. Deja el directorio de publicación en la raíz (`.`) — `netlify.toml` ya lo define

Desde ese momento, cada push a `main` se publica solo y el historial queda en Git.

### GitHub Pages (espejo)

Actívalo una vez en **Settings → Pages → Source: "GitHub Actions"**.
El workflow `deploy-pages.yml` se encarga del resto.

URL resultante: `https://andrescalderong.github.io/Pagina-WEB/`

> La etiqueta `canonical` apunta a Netlify de forma deliberada: así los
> buscadores tratan la versión de Netlify como la oficial y el espejo de
> GitHub Pages no compite con ella por el mismo contenido.

## Pendientes de personalización

El contenido sobre los proyectos es real y verificable. Los datos personales que
no se pudieron verificar quedaron marcados como marcadores de posición, resaltados
en la propia página con fondo dorado y comentarios `TODO — PERSONALIZAR` en el HTML:

- `index.html` → sección **Perfil**: formación, rol actual y ciudad
- `index.html` → sección **CV**: entradas reales de formación y experiencia
- `index.html` → sección **Contacto**: enlace de LinkedIn (comentado)

Al reemplazarlos, elimina también la clase `placeholder` para que desaparezca el
resaltado. Ningún marcador se imprime en el PDF del CV.

## Detalles de implementación

- **Tema claro/oscuro** — sigue la preferencia del sistema y admite elección
  manual, guardada en `localStorage`. Se aplica antes del primer render para
  evitar parpadeo.
- **Accesibilidad** — enlace para saltar al contenido, marcas semánticas,
  foco visible, `aria-expanded` en el menú y respeto por `prefers-reduced-motion`.
- **SEO** — metadatos Open Graph y Twitter Card, `canonical`, `sitemap.xml`
  y datos estructurados JSON-LD de tipo `Person`.
- **Rendimiento** — sin CDN, sin fuentes remotas y sin dependencias: solo tres
  archivos propios y tipografías del sistema.
- **CV en PDF** — el botón usa la impresión del navegador con una hoja de estilos
  específica, de modo que funciona sin necesidad de mantener un PDF aparte.
- **Rutas relativas** — el sitio funciona igual servido desde la raíz (Netlify)
  o desde una subcarpeta (GitHub Pages).

## Verificación realizada

Comprobado con Chromium sobre el HTML final:

| Comprobación | Resultado |
|---|---|
| Desbordamiento horizontal a 360 / 390 / 768 / 1280 px | Ninguno |
| Menú móvil (abrir, cerrar, `aria-expanded`) | Correcto |
| Cambio de tema y persistencia | Correcto |
| Tema oscuro completo | Correcto |
