<div align="center">
  <img src="assets/img/onlyLogoIcon.png" alt="Logotipo de RYO" width="100">
  <h1>RYO · Resolve Your Occurrences</h1>
  <p>Mesa de soporte para organizar incidencias y seguir el trabajo de un equipo.</p>
  <p><a href="https://github.com/espinosa-dev/RYO/releases">Descargas de Windows</a> · <a href="docs/GUIA_DE_USO.md">Guía de uso</a> · <a href="docs/ARQUITECTURA.md">Arquitectura</a> · <a href="TESTING.md">Pruebas</a></p>
</div>

> **Estado del proyecto:** RYO 1.1.0 es una demostración funcional con almacenamiento en el dispositivo. No conecta a un servidor de cuentas, no sincroniza equipos y no debe usarse con datos reales de soporte.

## Qué puedes probar

| Área | Funciones |
| --- | --- |
| **Resumen y análisis** | Indicadores de actividad, gráficos interactivos por estado y categoría, evolución temporal, tiempos de primera respuesta y métricas por persona en Empresa. |
| **Incidencias** | Tabla y tablero Kanban, búsqueda y filtros, prioridades, asignación individual o por grupo, comentarios e historial de cambios. |
| **Mensajes** | Conversaciones directas y grupales de demostración, menciones, reacciones, imágenes, PDF e incidencias compartidas. |
| **Administración local** | Empleados, grupos y roles, preferencias de tema y avisos, importación y exportación JSON. |

En la versión **1.1.0**, los gráficos circulares llevan a la lista filtrada, «En revisión» sustituye visualmente a «Pendiente» y el modo oscuro usa tonos gris pizarra. La edición instalable de escritorio añade el actualizador y conserva el icono de RYO en el ejecutable y en los accesos del instalador.

## Empezar

### Windows x64

1. Abre [RYO 1.1.0 · Windows x64](https://github.com/espinosa-dev/RYO/releases/tag/v1.1.0) o elige una versión estable en [GitHub Releases](https://github.com/espinosa-dev/RYO/releases).
2. Descarga y ejecuta **RYO-Setup.exe**. Después abre **RYO** desde el menú Inicio.
3. Pulsa **Usar demo** en la pantalla de acceso.

**Aviso:** el instalador de demostración 1.1.0 no lleva firma Authenticode. Windows puede advertir o bloquear su ejecución. Si lo bloquea o no quieres ejecutar software sin firma, prueba RYO desde el código fuente.

La copia instalada consulta versiones publicadas al arrancar. Si descarga una nueva, pide confirmación antes de cerrar y reiniciar RYO. No necesitas instalar Git ni Node.js para usar el instalador. Una copia portable no se actualiza sola. [Instalador y actualizaciones](docs/WINDOWS.md).

### Desde el código fuente

Necesitas **Node.js 22.12 o posterior** y **npm**:

```sh
git clone https://github.com/espinosa-dev/RYO.git
cd RYO
npm ci
npm run start:web
```

Abre [127.0.0.1:4173](http://127.0.0.1:4173/) y pulsa **Usar demo**. Como alternativa, `npm start` abre Electron en `127.0.0.1:4174`. La versión web y la de escritorio usan perfiles locales separados. No necesitan `.env`, base de datos ni cuentas externas.

| Comando | Resultado |
| --- | --- |
| `npm run check` | Comprueba sintaxis y referencias locales de la interfaz. |
| `npm test` | Ejecuta las pruebas de Node.js. |
| `npm run package:win` | Empaqueta RYO portable para Windows x64. |
| `npm run package:installer` | Genera un instalador Windows x64 de prueba y sus metadatos de actualización. |

## Documentación

- [Guía de uso](docs/GUIA_DE_USO.md): recorrido por la demo, guardado y copias.
- [Arquitectura](docs/ARQUITECTURA.md): módulos, almacenamiento, límites y qué falta para producción.
- [Windows y publicación](docs/WINDOWS.md): instalador, firma, artefactos y validación de una versión.
- [Plan de pruebas](TESTING.md): comprobaciones rápidas y escenarios manuales.

[Licencia MIT](LICENSE) · [Informar de un problema](https://github.com/espinosa-dev/RYO/issues). No adjuntes credenciales ni datos de soporte en una incidencia del repositorio.
