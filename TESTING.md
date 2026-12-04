# Comprobaciones de RYO

Esta guía cubre la MVP local web/Electron. Las pruebas automáticas comprueban sintaxis, archivos y servidor; los flujos de interfaz se comprueban manualmente. Un resultado automático correcto no acredita por sí solo todos los flujos de usuario.

## Preparación

1. Usa Node.js 22.12 o superior y ejecuta `npm ci` desde la raíz.
2. Exporta tus datos desde **Configuración → Datos** si necesitas conservarlos.
3. Para una pasada con datos conocidos, restablece la demo desde ese mismo panel.
4. Abre `npm run start:web` y entra en `http://127.0.0.1:4173`, o inicia Electron con `npm start`.
5. Accede con `Alvaro` / `1234`. Mantén conexión para cargar las fuentes e iconos de Google.

## Comprobaciones automáticas

```sh
npm run check
npm test
```

`check` analiza todos los JavaScript del proyecto y verifica las rutas locales declaradas en HTML/CSS, excluyendo `.git` y `node_modules`. No descarga ni verifica recursos externos y no ejecuta interacciones del navegador.

`test` usa el ejecutor integrado de Node.js, inicia un servidor en un puerto libre y lo cierra al terminar. Comprueba:

- Respuesta 200, contenido y MIME de acceso, tres páginas, estilos, JavaScript y logo.
- Respuesta 404 para `.env`, `.git`, dependencias, código del servidor, recursos inexistentes y rutas de escape.
- `HEAD` sin cuerpo, rechazo de `POST` con 405 y codificación inválida con 400.

No se necesitan dependencias de testing adicionales. Las pruebas no modifican datos de demo ni abren Electron.

## Recorrido manual de aceptación

Marca cada escenario como correcto, fallido o pendiente en el informe de la revisión. Anota navegador/sistema, ruta web o escritorio, pasos y resultado observado.

| Área | Pasos | Resultado esperado |
| --- | --- | --- |
| Acceso | Introducir credenciales incorrectas y después usar la demo. | Error visible y acceso al resumen con las credenciales correctas. |
| Recursos | Revisar acceso, logo, iconos y consola/red del navegador. | Logo visible y sin errores de carga de archivos locales. |
| Resumen | Comparar recuentos con incidencias; pasar el ratón por las barras y pulsar una. | Valores derivados de la demo, información al pasar el ratón y acceso al detalle filtrado. Tiempo de respuesta/satisfacción se identifican como ejemplo. |
| Tabla | Abrir Incidencias y revisar cabeceras/filas. | Referencia, título, solicitante, asignación, prioridad, estado y fecha alineados. |
| Alta | Crear incidencia con título/descripción, solicitante y prioridad. Recargar. | Incidencia nueva persistida y visible en la lista. |
| Filtros | Combinar estado desde el resumen superior, prioridad, persona/grupo, solicitante y texto. Limpiar filtros. | Solo coincidencias; al limpiar, lista completa. |
| Comentarios | Comentar, cerrar la incidencia e intentar comentar; reabrir. | Comentario con autor/fecha; cierre bloquea comentarios; reapertura los habilita. |
| Asignación | Añadir y quitar empleado/grupo. Abrir la vista completa. | Asignaciones visibles y registro con actor y fecha. |
| Línea de vida | Cambiar estado, editar datos y comentar desde el detalle. | Cambios visibles en el historial de la vista completa. |
| Administración | Crear/editar empleado; incluirlo en dos grupos; crear/editar/eliminar un grupo de prueba. | Datos persistidos, pertenencias actualizadas y chat privado del grupo creado. |
| Chats | Crear chat directo y grupal; enviar mensaje; recargar. | Miembros empleados de la empresa y mensajes guardados localmente. |
| Menciones | Escribir `@`, elegir un miembro y probar `@all`/`@todos` en un grupo. | Sugerencias y avisos simulados según preferencias. No hay entrega entre dispositivos. |
| Adjuntos | Adjuntar imagen/PDF pequeños; enviar y compartir una incidencia. | Imagen visible, PDF descargable e incidencia accesible desde el chat. |
| Búsqueda en chat | Buscar una palabra presente y otra ausente. | Coincidencias destacadas y mensajes restantes atenuados. |
| Opciones de chat | Vaciar un chat de prueba y eliminarlo desde los tres puntos. | Confirmación y acción aplicada solo tras aceptarla. |
| Perfil | Abrir desde la barra lateral y desde la cabecera; cambiar foto y estado. | Ambos accesos ofrecen el mismo menú y cambios persistidos. |
| Ausencia | Elegir Activo y dejar la aplicación abierta sin interacción durante 15 minutos. | Estado pasa a Ausente; comprobar sin mover el ratón dentro de la app. |
| Preferencias | Cambiar tema, tamaño de letra, zona horaria y avisos; guardar y recargar. | Preferencias conservadas; revisar contraste y legibilidad. |
| Notificaciones | Abrir panel, leer avisos y marcar todos como leídos. | Panel accesible, historial visible y contador actualizado. |
| Ayuda | Abrir FAQ y copiar correo. Pegarlo en un editor. | Texto copiado: `alvaroespinosamontesinos@gmail.com`. |
| Datos | Exportar todo; crear un cambio de prueba; importar la copia. | Estado restaurado desde JSON y estadísticas presentes en la exportación. |
| Diseño adaptable | Revisar a 1440, 1024 y 390 píxeles de ancho; minimizar barra lateral. | Navegación accesible, controles legibles y tablas con desplazamiento horizontal cuando sea necesario. |

## Escritorio y persistencia

1. Inicia `npm start`, crea una incidencia y cierra la ventana.
2. Vuelve a abrir: la incidencia debe conservarse en esa instalación (puerto 4174).
3. Abre simultáneamente la web (4173): tendrá su propio estado local.
4. Si el puerto 4174 está ocupado, el arranque debe mostrar un error claro y finalizar.

Una versión anterior usaba un puerto de escritorio aleatorio. Los datos asociados a aquellos puertos no se trasladan automáticamente al nuevo origen estable. Usa importación/exportación para mover datos entre entornos.

## Registro de esta consolidación

El 4 de diciembre de 2026 se ejecutaron `npm run check` y `npm test`: referencias locales y sintaxis correctas, 20 pruebas aprobadas (incluye la prueba contenedora). La comprobación visual en navegador y la apertura de Electron quedan pendientes de la pasada manual; no se atribuyen a las pruebas automáticas.

Para comunicar un fallo, incluye entorno, pasos mínimos, resultado esperado/obtenido y mensajes de consola. No adjuntes `.env` ni información privada en los informes.


## Validación de la actualización de diciembre de 2026

Automático: `npm run check` y `npm test` (servidor, cálculo de métricas, migración de mensajes/reacciones y caducidad de presencia). Las pruebas HTTP requieren acceso a sockets locales.

Verificado en navegador Chromium aislado:
- Abrir métricas desde tarjeta y cambiar indicador/mes/histórico.
- Colapsar/expandir menú con icono visible.
- Compartir incidencia, recargar y conservar tarjeta.
- Reaccionar, recargar y conservar reacción.
- Abrir panel de miembros de grupo.
- Vista móvil 390 × 844: lista, conversación, volver y ausencia de desbordamiento horizontal.

Pendiente de comprobación manual por restricciones de revisión automática sobre cambios de credenciales, eliminación de datos y permisos:
- Crear empleado ficticio, entrar con contraseña inicial, rechazar la misma contraseña, confirmar una nueva y comprobar que la anterior deja de funcionar.
- Crear chat de grupo, añadir/quitar miembros, promover administrador y comprobar que no se puede retirar el último administrador.
- Eliminar una incidencia compartida y comprobar el aviso; repetir con un empleado que pierde la asignación y no tiene otros permisos.

Pruebas de plataforma pendientes: controles nativos de Electron tras reinicio y recepción efectiva de avisos del sistema en cada dispositivo. La interfaz incluye «Activar avisos del sistema» y «Probar aviso». No se ha implementado entrega push remota con la app cerrada.
