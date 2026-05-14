# Guía de configuración

## Requisitos

- Cuenta de Google con acceso a Google Sheets y Apps Script
- Navegador moderno (Chrome, Edge, Firefox)

## Paso 1 — Crear la Google Sheet

1. Abre [sheets.google.com](https://sheets.google.com) y crea una hoja nueva.
2. Nómbrala como prefieras (ej. `Solicitudes de acceso`).
3. La fila 1 debe tener estos encabezados en orden (columnas A–N):

```
Cliente | Compañia | PROJECT ID | DATASET | USUARIO | MAIL | Roles | Perfil Data sensible | Area interna | Convención nombre grupo | Descripción | Grupo gcp | Roles Proyecto | Roles Dataset
```

> Las columnas C, D, J, L, M y N las deja vacías el script automáticamente.

## Paso 2 — Crear el script en Apps Script

1. Con la hoja abierta ve a **Extensiones → Apps Script**.
2. Borra el código por defecto y pega el contenido de `apps-script/Code.gs`.
3. Guarda el proyecto (Ctrl+S) con el nombre `Formulario Siesa`.

## Paso 3 — Desplegar como aplicación web

1. Clic en **Implementar → Nueva implementación**.
2. Tipo: **Aplicación web**.
3. Configuración:
   - Ejecutar como: `Yo`
   - Quién tiene acceso: `Cualquiera`
4. Clic en **Implementar**.
5. Si aparece aviso de permisos → **Configuración avanzada → Ir al proyecto → Permitir**.
6. Copia la **URL** que termina en `/exec`.

## Paso 4 — Configurar el formulario

1. Copia `config.example.js` y renómbralo a `config.js`.
2. Pega la URL copiada:

```js
const FORM_SUBMIT_URL = "https://script.google.com/macros/s/TU_ID/exec";
```

## Paso 5 — Probar

1. Abre `solicitud-acceso-gcp.html` en el navegador.
2. Rellena todos los campos y haz clic en **Enviar**.
3. Verifica que aparece la fila en la Google Sheet.

## Notas

- `config.js` está en `.gitignore` para no exponer la URL en el repositorio.
- Si modificas `Code.gs`, vuelve a desplegar una **nueva versión** en Apps Script para que los cambios tomen efecto en `/exec`.
- El formulario envía datos como `application/x-www-form-urlencoded` (POST estándar via iframe oculto).
