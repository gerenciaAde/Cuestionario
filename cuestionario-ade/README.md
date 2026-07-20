# ADE — Cuestionario Odoo

Formulario web brandeado para clientes potenciales. **Cada respuesta se guarda en Google Sheets** (descargable como Excel).

Proyecto independiente — no requiere Glow ni ade-facturas.

## Qué incluye

- Formulario multi-paso con diseño ADE
- Explicaciones en preguntas técnicas («¿Qué significa esto?»)
- Bloques condicionales (finanzas, POS, nómina, etc. según lo que marque el cliente)
- Respuestas en una Google Sheet que puedes ver, filtrar y exportar a `.xlsx`

## Configuración (10 minutos)

### 1. Google Sheet

1. Ve a [Google Sheets](https://sheets.google.com) y crea una hoja nueva.
2. Nómbrala algo como **Respuestas ADE Odoo**.

### 2. Apps Script (recibe las respuestas)

1. En la hoja: **Extensiones → Apps Script**
2. Borra el código default y pega el contenido de `google-apps-script/Code.gs`
3. Guarda (Ctrl+S)
4. **Implementar → Nueva implementación**
   - Tipo: **App web**
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona**
5. Autoriza los permisos cuando lo pida
6. **Copia la URL** de la app web (termina en `/exec`)

### 3. Conectar el formulario

Abre `js/config.js` y pega la URL:

```js
const ADE_CONFIG = {
  GOOGLE_SCRIPT_URL: "https://script.google.com/macros/s/TU_ID/exec",
};
```

### 4. Publicar el formulario

Opciones sencillas:

**A) Netlify Drop (rápido, gratis)**  
Arrastra la carpeta `ade-cuestionario-odoo` a [app.netlify.com/drop](https://app.netlify.com/drop). Te da un link público.

**B) GitHub Pages**  
Sube el repo y activa Pages en la rama `main`.

**C) Local (solo pruebas)**  
```bash
cd ade-cuestionario-odoo
npx serve .
```
Abre `http://localhost:3000`

## Ver las respuestas

1. Abre tu Google Sheet
2. Cada envío aparece como una fila nueva
3. Para Excel: **Archivo → Descargar → Microsoft Excel (.xlsx)**

## Estructura

```
ade-cuestionario-odoo/
├── index.html              # Página del formulario
├── css/styles.css          # Estilos ADE
├── js/
│   ├── config.js           # ← URL de Google Apps Script
│   ├── questions.js        # Preguntas y bloques
│   └── app.js              # Lógica del formulario
├── assets/logo.png         # Logo ADE
└── google-apps-script/
    └── Code.gs             # Script para Google Sheets
```

## Personalizar preguntas

Edita `js/questions.js`. Cada pregunta puede tener:

- `help`: texto que aparece al hacer clic en «¿Qué significa esto?»
- `showIf`: mostrar solo si otra respuesta aplica
- `required`: obligatorio

## Soporte

Si el envío falla, revisa:

1. Que la URL en `config.js` termine en `/exec` (no `/dev`)
2. Que la app web esté desplegada con acceso «Cualquier persona»
3. Que autorizaste el script en Google
