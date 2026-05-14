# Formulario de Solicitud de Acceso · Siesa

Formulario web estático que registra solicitudes de acceso directamente en una hoja de cálculo de **Google Sheets** a través de **Google Apps Script**.

## Vista general

```
formulario-google-sheets/
├── assets/               # Logo e imágenes
├── apps-script/
│   └── Code.gs           # Script backend (Google Apps Script)
├── docs/
│   └── setup.md          # Guía de configuración paso a paso
├── solicitud-acceso-gcp.html  # Interfaz del formulario
├── app.js                # Lógica de validación y envío
├── styles.css            # Estilos visuales
├── config.example.js     # Plantilla de configuración (sin URL real)
└── .gitignore
```

## Campos del formulario

| Campo | Tipo | Columna en Sheets |
|---|---|---|
| Cliente | Texto | A |
| Compañía | Texto | B |
| Usuario | Texto | E |
| Email | Email | F |
| Roles | Desplegable | G |
| Perfil data sensible | Sí / No | H |
| Área interna | Texto | I |
| Descripción | Texto largo | K |

## Inicio rápido

1. Clona el repositorio
2. Copia `config.example.js` → `config.js`
3. Pega tu URL de Apps Script en `config.js`
4. Abre `solicitud-acceso-gcp.html` en el navegador

> Consulta [docs/setup.md](docs/setup.md) para la guía completa de configuración.

## Tecnologías

- HTML5 / CSS3 / JavaScript (sin frameworks)
- Google Apps Script (backend serverless)
- Google Sheets (base de datos)
