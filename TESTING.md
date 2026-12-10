# Pruebas de RYO

[Inicio del repositorio](README.md) · [Guía de uso](docs/GUIA_DE_USO.md) · [Windows y publicación](docs/WINDOWS.md)

Las comprobaciones automáticas no abren Electron ni sustituyen las pruebas manuales de Windows. Usa datos ficticios y, para instalar o desinstalar, una VM o una cuenta de prueba.

## Automáticas

Requisitos: Node.js 22.12 o posterior, npm y acceso a sockets locales para las pruebas HTTP.

```sh
npm ci
npm run check
npm test
```

| Área | Cobertura |
| --- | --- |
| Comprobaciones estáticas | Sintaxis JavaScript y referencias locales de HTML/CSS. No se validan recursos de terceros. |
| Servidor HTTP | Acceso a recursos, tipos de contenido y `HEAD`, métodos no permitidos y rutas no públicas. |
| Dominio y almacenamiento | Cálculo de métricas, migración de estado, reacciones y caducidad de presencia. |
| Incidencias y análisis | Filtros combinados, normalización, preferencias, series temporales, métricas de equipo y proporciones de los gráficos. |
| Mensajes | Funciones aisladas del panel de reacciones y sus límites de posición. |
| Windows | Detección de la estructura instalada, fuente de actualización, exclusión de portable/desarrollo, ciclo de vida Squirrel, fallo de red y confirmación de reinicio con dobles de prueba. |

## Aceptación manual

1. Exporta cualquier dato que quieras conservar. Usa una sesión aislada o restablece la demo desde **Configuración → Datos**.
2. Inicia la web con `npm run start:web` y abre [127.0.0.1:4173](http://127.0.0.1:4173/), o ejecuta `npm start` para escritorio.
3. Prueba un acceso incorrecto, entra con **Usar demo** y recorre los escenarios.

| Escenario | Comprobación |
| --- | --- |
| Resumen | Ambos anillos muestran el total correcto y segmentos proporcionales. Una categoría y «En revisión» abren su lista filtrada; repite con Tab e Intro sobre la leyenda. |
| Tabla y Kanban | Crea una incidencia, aplica búsqueda y filtros, cambia de vista y comprueba que siguen activos. Mueve la tarjeta y revisa el cambio en la tabla y el historial. |
| Detalle | Añade responsables y un comentario. Cierra y comprueba que el comentario se bloquea; reabre y vuelve a comentar. Abre y cierra la vista ampliada. |
| Roles locales | Crea un empleado ficticio y comprueba el cambio obligatorio de contraseña inicial. Asigna varios grupos; comprueba que al usuario no administrador no le aparece Empresa. |
| Mensajes | Crea chats directo y grupal, menciona a un miembro, comparte una incidencia y adjunta una imagen/PDF pequeños. Busca texto, cambia el icono del grupo y añade una reacción sin desplazar el mensaje. |
| Análisis y empresa | Cambia 7/30/90 días, contrasta eventos contra incidencias de prueba y revisa métricas por persona. |
| Preferencias | Activa el tema oscuro, cambia tamaño de texto y zona horaria y recarga. Verifica los mismos colores en Resumen, Incidencias, Análisis, Empresa y Mensajes. Prueba un aviso con el permiso correspondiente. |
| Datos | Exporta, crea una incidencia y restaura la copia. La incidencia añadida después de exportar debe desaparecer; usa solo datos ficticios. |
| Adaptación | Comprueba 1440, 1024 y 390 píxeles de ancho. Kanban, tabla y chat deben desplazarse dentro de su zona, no desbordar la página. |

## Windows y actualización integral

- **Escritorio:** comprueba que el puerto `4174` queda libre al cerrar; si ya está ocupado al iniciar, RYO debe mostrar un error claro. Confirma la persistencia tras dos arranques y que la versión web (4173) mantiene un estado independiente.
- **Artefactos:** genera una copia de prueba con `npm run package:installer`. Comprueba el icono en el instalador, `RYO.exe` y acceso de Inicio; valida el hash y el tamaño del paquete contra `RELEASES`. Que un paquete se genere no demuestra que la actualización en vivo funcione.
- **Instalador:** en una VM o cuenta de pruebas, instala desde `RYO-Setup.exe`. Comprueba que existen la carpeta versionada y `Update.exe`, que abre desde Inicio y que el icono y las notificaciones nativas corresponden a RYO.
- **Actualizador:** con una versión anterior instalada y una superior publicada, guarda una incidencia ficticia y elige «Ahora no» cuando llegue el aviso. Vuelve a abrir, acepta actualizar y comprueba versión, icono, tema y persistencia de la incidencia. Repite el arranque sin red para verificar que no queda bloqueado. La prueba contra GitHub requiere dos versiones compatibles publicadas.

Para informar de un fallo, anota sistema/navegador, versión, pasos, resultado esperado y resultado observado. No adjuntes `.env`, credenciales ni datos de soporte.
