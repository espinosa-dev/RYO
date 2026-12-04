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

Para usar el icono y el nombre propios de RYO en la barra de tareas y las notificaciones de Windows, genera y abre la versión empaquetada:

```sh
npm run package:win
```

El ejecutable queda en `dist/RYO-win32-x64/RYO.exe`. La ejecución mediante `npm start` usa el ejecutable genérico de Electron y Windows puede mostrar «Electron» como remitente de los avisos.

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

Antes de usar RYO con información real quedan por implementar autenticación, permisos por empresa y empleado en el servidor, base de datos, sincronización entre dispositivos, entrega de notificaciones, almacenamiento de archivos y validación completa de importaciones. Las métricas se calculan desde las fechas de creación, comentarios y resoluciones; los períodos sin respuestas muestran «Sin datos».

## Licencia y contacto

[MIT](LICENSE). Contacto: **alvaroespinosamontesinos@gmail.com**. La aplicación permite copiar ese correo desde su panel de ayuda.


## Actualización de experiencia · diciembre 2026

- Resumen semanal: incidencias atendidas, totales, resueltas y tiempo medio de primera respuesta. Cada tarjeta abre métricas con selector de indicador y semanas, meses o histórico. Los recuentos se apilan por prioridad; el tiempo muestra una media, sin sumar tiempos incompatibles.
- Las semanas empiezan el lunes en el calendario local. Se compara el período actual en curso con el anterior completo. El histórico compara la última semana con la media de todas las anteriores; no existe un período anterior a toda la vida de la aplicación. Una base cero con actividad nueva se muestra sin comparación, evitando porcentajes infinitos. El signo positivo es verde y el negativo rojo; en tiempo de respuesta, disminuir es una mejora.
- Nueva incidencia solo en Incidencias, cabecera fija y scroll fino. Menú colapsable con control visible, accesos rápidos de empresa y perfil flotante. En móvil se accede a ajustes desde el avatar superior.
- Presencia Disponible/Ausente/Ocupado/Desconectado con duraciones de 15 o 30 minutos, 1, 8 o 24 horas, o Siempre. Se guardan inicio y vencimiento por empleado; se comprueba cada 10 segundos y al volver a abrir. Sin un servidor, no se ejecuta código mientras todos los clientes están cerrados.
- Mensajes con vistas separadas de lista y conversación en móvil, texto truncado, tarjetas de incidencia persistentes y aviso si ya no existe o no es accesible. Acceso local a incidencias para administradores, solicitantes, creadores y participantes/asignados.
- Chats directos por búsqueda de empleado; grupos con iniciales, logo y administradores. El creador es el administrador inicial. Solo administradores del chat gestionan miembros, moderan mensajes ajenos o vacían/eliminan el chat; cada autor puede eliminar sus mensajes. No se permite guardar un grupo sin administrador.
- Reacciones persistentes, recuento por emoji y nombres al pasar el cursor. No leídos por empleado y sincronización entre pestañas del mismo origen; todavía no entre dispositivos.
- Altas con usuario único y contraseña inicial. Primer acceso obliga a sustituirla y confirmarla. Las credenciales de esta demo local usan PBKDF2 con sal; no sustituyen Supabase Auth ni los permisos del servidor. No introducir contraseñas reales en esta demo.
- Crear grupo de empresa permite elegir si se crea también su chat. Ajustes de ausencia automática, reducción de animaciones y notificaciones del sistema. Los avisos requieren permiso explícito del navegador/OS, y Ocupado los silencia. Hay un botón de prueba; los dispositivos móviles necesitan un navegador compatible y un origen seguro (HTTPS al publicar).
- Electron reemplaza la barra nativa coloreada por una zona de arrastre discreta de 36 px y conserva minimizar, maximizar y cerrar. Reiniciar Electron para aplicar el cambio.

La entrega push con la app cerrada, los permisos efectivos y la sincronización multiusuario se implementarán con el backend. El service worker actual muestra notificaciones locales y enfoca la app al pulsarlas; no hay suscripción push ni proveedor conectado.

## Propuesta para la siguiente etapa

1. **Supabase primero:** Auth, pertenencia a empresas y RLS para incidencias, chats, mensajes, reacciones y archivos; altas administrativas mediante función de servidor y contraseñas iniciales de un solo uso. Migración explícita de los datos locales, sin importar hashes demo como cuentas reales.
2. **Operación del equipo:** SLA por prioridad, vencimientos, escalado y avisos antes de incumplirlos; vista «Mis incidencias» y filtros guardados.
3. **Trabajo diario:** borradores persistentes por chat, respuestas rápidas, búsqueda global, edición de mensajes con historial y confirmación de lectura.
4. **Trazabilidad:** papelera con recuperación, registro de cambios de permisos y miembros, historial de responsables y registro estable de primera respuesta/resolución.
5. **Móvil y escritorio:** instalación PWA, push real mediante suscripciones y backend, enlaces profundos, adjuntos en Storage, gestión de conexión y cola de acciones pendientes.
6. **Métricas útiles:** intervalos personalizados, comparación de períodos equivalentes, objetivos SLA, desglose por equipo y exportación de informes.


### Correcciones de escritorio

La cabecera de Electron queda fija debajo del área de arrastre y el menú ocupa hasta el borde inferior. Los avisos de Electron usan el sistema nativo mediante un puente aislado; en la web dependen del permiso del navegador. «Probar aviso» envía un aviso incluso cuando el estado es Ocupado, para comprobar que la integración funciona. La cuenta inicial `emp-alvaro` recupera el rol Administrador si un estado local anterior lo alteró. Hay que cerrar y abrir Electron para cargar el nuevo proceso principal y el puente de avisos.


## Ajustes de interfaz · diciembre 2026

En Mensajes, la página permanece inmóvil y solo se desplaza el historial. Los administradores editan logo, nombre, miembros y roles en un panel dentro del chat. Los chats libres permiten salir; los chats asociados a grupos de empresa siguen su pertenencia. Crear chat usa búsqueda de empleados y logo opcional. Cancelar el alta de un empleado vuelve a Empleados. Los avisos con destino guardado abren la incidencia o conversación correspondiente.

La pantalla de acceso usa textos generales para cualquier empresa. El gráfico muestra datos ilustrativos marcados con asterisco solo en períodos históricos vacíos; la semana actual y las tarjetas usan incidencias reales. Por tanto, una comparación con asterisco incluye una base ilustrativa.

En Windows, RYO configura un identificador y acceso directo propios para que los avisos aparezcan bajo RYO. En desarrollo crea `RYO.lnk` en el menú Inicio del usuario al arrancar; al distribuir una versión instalada, el instalador debe crear el acceso directo con el mismo identificador.


## Ajustes de interfaz · continuación

La vista «Desde el inicio» usa una serie acumulada que empieza en cero. Muestra 0 % si no hay actividad y 100 % del avance acumulado cuando la hay; ese 100 % es una escala de progreso desde la base cero, no la tasa de crecimiento clásica, que no está definida con denominador cero. Las vistas de semanas y meses conservan la comparación con el período anterior.

El chat deja 12 px de separación inferior. En Electron las incidencias se colocan por debajo de la zona de arrastre y el control de ampliar vuelve a la vista lateral al pulsarlo de nuevo. Los logos de grupo se ajustan completos al recuadro; el nombre se guarda al editarlo y las listas de miembros y resultados de búsqueda se desplazan por separado. Los selectores comparten estilos de borde, flecha y foco. La zona de acceso reutiliza el icono de RYO a tamaño adecuado y presenta el producto sin referencias a una empresa concreta.
