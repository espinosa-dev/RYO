# Arquitectura de RYO

[Inicio del repositorio](../README.md) · [Guía de uso](GUIA_DE_USO.md) · [Pruebas](../TESTING.md)

RYO usa HTML, CSS y JavaScript sin framework de interfaz. Node.js sirve los recursos estáticos tanto para el navegador como para la ventana de Electron. El proceso de escritorio y el renderizador están separados.

```text
Navegador o ventana Electron
  páginas HTML + CSS + JavaScript
                │
                ├── operaciones, validación y vistas de la demo
                └── localStorage del perfil y del origen

Proceso principal de Electron (solo escritorio)
  servidor HTTP en 127.0.0.1 + ventana + avisos nativos
  puente preload → IPC acotado
  autoUpdater → Squirrel.Windows → GitHub Releases (solo edición instalada)
```

## Mapa del código

| Ruta | Responsabilidad |
| --- | --- |
| [`index.html`](../index.html), [`pages/`](../pages) | Acceso, resumen, incidencias, mensajes, análisis y empresa. |
| [`js/app.js`](../js/app.js), [`js/login.js`](../js/login.js) | Estado de la demo, navegación, interfaz, eventos y acceso inicial. |
| [`js/domain.js`](../js/domain.js), [`js/credentials.js`](../js/credentials.js) | Lógica de dominio, migraciones y credenciales locales de demostración. |
| [`js/incident-queue.js`](../js/incident-queue.js), [`js/messages-workspace.js`](../js/messages-workspace.js) | Selectores de incidencias y apoyo a interacciones de mensajes. |
| [`js/operations-analytics.js`](../js/operations-analytics.js), [`js/operations-view.js`](../js/operations-view.js) | Cálculo y renderizado de análisis y métricas de empresa. |
| [`css/`](../css), [`assets/`](../assets) | Tema, vistas, logotipos e icono. |
| [`server.js`](../server.js), [`sw.js`](../sw.js) | Servidor de recursos y apoyo a avisos web locales. |
| [`electron-main.js`](../electron-main.js), [`electron-preload.js`](../electron-preload.js) | Ventana, ciclo de vida, IPC y puente a capacidades de escritorio. |
| [`electron-updates.js`](../electron-updates.js), [`scripts/`](../scripts) | Integración del actualizador, empaquetado y comprobaciones estáticas. |
| [`tests/`](../tests), [`RYO-diagram.drawio`](../RYO-diagram.drawio) | Pruebas automatizadas y diagrama de diseño inicial. |

## Límites deliberados de la demo

- **Persistencia:** el estado está en `localStorage` bajo `ryo-demo-v2`, con migración desde `ryo-demo-v1`. La sincronización entre pestañas, cuando se aplica, depende del mismo origen y perfil. La importación/exportación JSON permite trasladar copias de forma explícita.
- **Acceso:** los perfiles, roles y cambios de contraseña se simulan en el cliente. El uso de PBKDF2 para credenciales de demo no convierte ese modelo en autenticación ni autorización de producción.
- **Escritorio:** el renderizador no tiene integración directa con Node.js; usa un preload con aislamiento y sandbox. El servidor admite solo `GET` y `HEAD` y restringe las rutas a recursos públicos de la app; no sirve `.env`, código del servidor ni dependencias. Se enlaza únicamente a la interfaz loopback.
- **Informes:** las vistas calculan actividad a partir de las fechas de creación, comentarios y resolución disponibles. Las muestras ilustrativas del resumen se distinguen de los datos observados. No hay encuestas conectadas ni informes sobre empleados reales.
- **Fuera de alcance:** base de datos remota, identidad real, aislamiento entre empresas, sincronización multiusuario, almacenamiento de adjuntos, push remoto y auditoría de servidor. Antes de usar datos reales se deben implementar y revisar estas funciones.

Google Fonts y Material Symbols pueden depender de Internet; el código y los logotipos principales se sirven localmente.
