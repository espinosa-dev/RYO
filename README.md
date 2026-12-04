# RYO · Resolve Your Occurrences

Aplicación de gestión de incidencias y soporte para empresas, disponible como web y aplicación de escritorio con Electron. Esta versión es una **MVP con datos de demostración y almacenamiento local**.

## Puesta en marcha

Requisitos: Node.js **22.12 o superior** y npm. Ejecuta los comandos desde la carpeta del proyecto, por ejemplo `C:\Users\7J\Desktop\RYO`.

```sh
npm ci
```

### Web

```sh
npm run start:web
```

Abre [RYO web](http://127.0.0.1:4173). Detén el servidor con `Ctrl+C`. Puedes cambiar el puerto con la variable de entorno `PORT`.

### Escritorio

```sh
npm start
```

`npm run start:desktop` es un alias. Electron abre una ventana y sirve la aplicación en `127.0.0.1:4174`; ese puerto debe estar libre. La instalación de Electron requiere conexión para descargar su ejecutable. Todavía no se generan instaladores para Windows, macOS o Linux.

### Acceso de demostración

| Usuario | Contraseña |
| --- | --- |
| `Alvaro` | `1234` |

También puedes usar el botón **Usar demo**. No hace falta configurar `.env` ni conectar una base de datos.

## Funciones de la MVP

| Área | Disponible |
| --- | --- |
| Resumen | Recuentos de incidencias, gráficos por estado/categoría y enlaces a solicitudes filtradas. |
| Incidencias | Creación, edición y eliminación; prioridad, estado, solicitante, búsqueda y filtros combinables. |
| Colaboración | Asignación de personas/grupos, comentarios en incidencias abiertas y línea de vida en vista completa. |
| Empresa | Nombre/logotipo, altas y cambios de empleados, grupos y pertenencia a varios grupos. |
| Mensajes | Chats internos directos/grupales, búsqueda, menciones, imágenes/PDF e incidencias compartidas. |
| Perfil y preferencias | Foto, presencia, tema claro/oscuro, tamaño de texto, zona horaria y preferencias de avisos. |
| Ayuda y datos | FAQ, copia del correo de soporte, notificaciones, importación/exportación JSON y estadísticas de empleados. |

El usuario inicial tiene el rol administrador. Los roles y avisos funcionan como una simulación local; no son un sistema de autorización del servidor ni una entrega real de mensajes a otros usuarios.

## Almacenamiento y copias

- Los datos se guardan bajo la clave `ryo-demo-v2` de `localStorage`; se contempla la migración de la demo anterior (`ryo-demo-v1`).
- Cada navegador y dirección/puerto mantiene su propia información. La web y Electron no comparten datos entre sí.
- En **Configuración → Datos**, exporta todos los datos antes de cambiar de entorno o restablecer la demo. La exportación de incidencias incluye empleados, grupos y estadísticas derivadas.
- La importación sustituye el estado local: utiliza una exportación de RYO como formato de referencia.
- Los adjuntos se guardan dentro del almacenamiento local, con un límite aproximado de 2 MB por selección. No hay un servicio de archivos.
- El cambio automático a ausente se activa tras 15 minutos sin actividad con la aplicación abierta.

Google Fonts proporciona las tipografías e iconos Material Symbols y requiere conexión; los logotipos se cargan desde el proyecto. El servidor local solo publica páginas, estilos, scripts del navegador e imágenes de la aplicación.

## Comandos de desarrollo

| Comando | Uso |
| --- | --- |
| `npm run start:web` | Servidor web en el puerto 4173. |
| `npm start` | Aplicación Electron en el puerto 4174. |
| `npm run check` | Sintaxis JavaScript y referencias locales en HTML/CSS. |
| `npm test` | Pruebas HTTP del servidor, recursos y archivos privados. |

Consulta [TESTING.md](TESTING.md) para los escenarios manuales y el alcance de las pruebas automáticas.

## Estructura

```text
index.html                 Acceso a la demo
pages/                     Resumen, incidencias y mensajes
js/app.js                  Estado local, vistas y acciones de la MVP
js/login.js                Acceso de demostración
css/                       Estilos de acceso, base y ampliaciones de la MVP
assets/img/                Logotipos del proyecto
server.js                  Servidor estático compartido por web y Electron
electron-main.js           Ventana y ciclo de vida de escritorio
scripts/check.js           Comprobaciones estáticas
tests/server.test.js       Pruebas HTTP con Node.js
RYO-diagram.drawio         Diagrama de diseño original
```

## Próxima etapa

Antes de usar RYO con información real quedan por implementar autenticación, permisos por empresa y empleado en el servidor, base de datos, sincronización entre dispositivos, entrega de notificaciones, almacenamiento de archivos y validación completa de importaciones. Los indicadores de tiempo de respuesta y satisfacción aún son valores de ejemplo; los recuentos por estado y categoría sí se calculan desde las incidencias locales.

## Licencia y contacto

[MIT](LICENSE). Contacto: **alvaroespinosamontesinos@gmail.com**. La aplicación permite copiar ese correo desde su panel de ayuda.
