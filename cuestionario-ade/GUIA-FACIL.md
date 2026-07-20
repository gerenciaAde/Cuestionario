# Guía fácil — Conectar el formulario a Excel (Google Sheets)

Esta guía es para **alguien sin conocimientos técnicos**. Solo necesitas una cuenta de Gmail.

---

## ¿Qué vas a lograr?

Cuando un cliente llene el formulario en la web, **tú verás sus respuestas en una hoja de cálculo** (como Excel). Puedes abrirla desde el celular o la computadora.

---

## PARTE 1 — Crear la hoja donde llegan las respuestas

### Paso 1
Abre tu navegador (Chrome) y entra a: **https://sheets.google.com**

### Paso 2
Haz clic en el **+ En blanco** para crear una hoja nueva.

### Paso 3
Arriba a la izquierda, donde dice "Hoja de cálculo sin título", escribe:
**Respuestas ADE Odoo**

### Paso 4
En el menú de arriba, busca **Extensiones** → haz clic en **Apps Script**

Se abrirá una pestaña nueva con un editor de código.

---

## PARTE 2 — Pegar el código mágico

### Paso 5
En Apps Script verás un archivo que se llama `Código.gs` con unas líneas de ejemplo.

**Selecciona TODO** ese texto (Ctrl+A o Cmd+A) y **bórralo**.

### Paso 6
Abre en tu computadora el archivo:
```
ade-cuestionario-odoo / google-apps-script / Code.gs
```

Copia **todo** el contenido (Ctrl+A, Ctrl+C) y pégalo en Apps Script (Ctrl+V).

### Paso 7
Haz clic en el icono de **disquete 💾** (Guardar) arriba a la izquierda.

Si te pide ponerle nombre al proyecto, escribe: **ADE Formulario**

---

## PARTE 3 — Publicar para que el formulario pueda enviar datos

### Paso 8
Arriba a la derecha, haz clic en **Implementar** → **Nueva implementación**

### Paso 9
Donde dice "Seleccionar tipo", haz clic en el engranaje ⚙️ y elige **App web**

### Paso 10
Configura así:
- **Descripción:** ADE cuestionario (puede ser cualquier texto)
- **Ejecutar como:** **Yo** (tu correo de Gmail)
- **Quién tiene acceso:** **Cualquier persona**

### Paso 11
Haz clic en **Implementar**

### Paso 12 — IMPORTANTE
Google te pedirá **autorizar**. Esto es normal:
1. Clic en **Acceder**
2. Elige tu cuenta de Gmail
3. Si dice "Google no verificó esta app", clic en **Avanzado** → **Ir a ADE Formulario (no seguro)**
4. Clic en **Permitir**

### Paso 13
Te aparecerá una **URL** larga que termina en `/exec`

Haz clic en **Copiar** y guárdala en un bloc de notas. Se ve así:
```
https://script.google.com/macros/s/AKfycb.............../exec
```

---

## PARTE 4 — Conectar la URL al formulario

### Paso 14
Abre el archivo:
```
ade-cuestionario-odoo / js / config.js
```

Verás esto:
```js
GOOGLE_SCRIPT_URL: "PEGAR_URL_DE_GOOGLE_APPS_SCRIPT_AQUI",
```

Reemplaza `PEGAR_URL_DE_GOOGLE_APPS_SCRIPT_AQUI` con la URL que copiaste en el Paso 13.

**Ejemplo:**
```js
GOOGLE_SCRIPT_URL: "https://script.google.com/macros/s/AKfycb.../exec",
```

Guarda el archivo.

---

## PARTE 5 — Probar que funciona

### Paso 15
Abre el formulario en el navegador (si lo tienes local: http://localhost:3456)

### Paso 16
Llena el formulario con datos de prueba y envíalo.

### Paso 17
Vuelve a tu Google Sheet **Respuestas ADE Odoo** y refresca la página (F5).

Deberías ver una **fila nueva** con las respuestas. ¡Listo!

---

## Cómo ver las respuestas como Excel

1. Abre la Google Sheet
2. Menú **Archivo** → **Descargar** → **Microsoft Excel (.xlsx)**
3. Se descarga un archivo Excel a tu computadora

---

## Cómo compartir el formulario con clientes

La forma más fácil:

1. Entra a **https://app.netlify.com/drop**
2. Arrastra la carpeta completa `ade-cuestionario-odoo` a esa página
3. Te dará un link tipo `https://algo-random.netlify.app`
4. Ese link se lo mandas a tus clientes

---

## Si algo falla

| Problema | Solución |
|----------|----------|
| "Falta configurar la URL" | Revisa que pegaste la URL en `config.js` y que termina en `/exec` |
| El formulario envía pero no aparece nada en la hoja | Vuelve a Apps Script → Implementar → **Administrar implementaciones** → edita → **Nueva versión** → Implementar de nuevo |
| Google pide autorización otra vez | Normal la primera vez. Sigue los pasos del Paso 12 |
| No encuentro Apps Script | Está en **Extensiones** dentro de Google Sheets (no en Gmail) |

---

## ¿Necesitas ayuda?

Si quieres, mándame la URL que te dio Google (Paso 13) y yo te ayudo a pegarla en `config.js`.
