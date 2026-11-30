# OPTICA · tienda online

Web de la óptica hecha con Astro. Los clientes eligen anteojos, arman el carrito y el pedido llega por WhatsApp.

> **Dónde se corren los comandos:** en una terminal (PowerShell) abierta **dentro de la carpeta del proyecto**
> (`optica1`). En VS Code: menú *Terminal → New Terminal*. Fuera de VS Code: abrí la carpeta en el
> Explorador de archivos, hacé clic en la barra de direcciones, escribí `powershell` y apretá Enter.

---

## 1. Verla en tu computadora

Solo la primera vez (instala las piezas, como armar los muebles antes de abrir el local):

```powershell
npm install
```

Cada vez que quieras verla:

```powershell
npm run dev
```

Abrí en el navegador la dirección que aparece (por ejemplo `http://localhost:4321`). Se actualiza sola
cuando guardás un cambio. Para apagarla: `Ctrl + C` en la terminal.

---

## 2. Cambiar datos sin saber programar

| Qué querés cambiar | Archivo |
|---|---|
| Nombre, WhatsApp, dirección, horarios, redes, envíos, formas de pago | `src/data/negocio.js` |
| Productos y precios | `src/data/productos.json` |
| Fotos de productos | carpeta `src/assets/fotos/` (mismo nombre que figura en `productos.json`) |
| Dirección final de la web | archivo `.env` (copiá `.env.example` si no existe) |

Para agregar un producto, copiá un bloque `{ ... }` en `productos.json`, cambiale `id`, `slug` (el link, sin
espacios ni acentos), nombre, precio y foto. Para ocultarlo sin borrarlo: `"activo": false`.

---

## 3. Publicarla en Netlify (gratis)

1. Subí el proyecto a GitHub (rama `astro`).
2. Entrá a [app.netlify.com](https://app.netlify.com) → **Add new site → Import an existing project** → elegí GitHub y el repositorio.
3. En **Branch to deploy** poné `astro`. El resto ya viene configurado (archivo `netlify.toml`).
4. En **Site configuration → Environment variables** agregá `PUBLIC_SITE_URL` con la dirección final (ej. `https://www.tuoptica.com.ar`).
5. Tocá **Deploy**. En uno o dos minutos te da un link `algo.netlify.app`.

Desde ahí, cada vez que subís un cambio a GitHub, Netlify publica la nueva versión solo.

---

## 4. Conectar tu dominio (ej. tuoptica.com.ar)

1. En Netlify: **Domain management → Add a domain** → escribí tu dominio.
2. Netlify te muestra los datos a cargar. Lo más simple: usar los **servidores DNS de Netlify** (cuatro direcciones tipo `dns1.p01.nsone.net`).
3. Entrá a donde compraste el dominio (para `.com.ar` es [NIC Argentina](https://nic.ar)) → *Delegaciones* → pegá esas direcciones.
4. Esperá (puede tardar de minutos a 24 h). Netlify activa el candado HTTPS solo.
5. Actualizá `PUBLIC_SITE_URL` en Netlify con el dominio nuevo y volvé a publicar (**Deploys → Trigger deploy**).

---

La versión anterior (React + Vite) quedó guardada intacta en la rama `main`.
