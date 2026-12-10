# Guía de uso de RYO

[Inicio del repositorio](../README.md) · [Arquitectura](ARQUITECTURA.md) · [Instalador y actualizaciones](WINDOWS.md)

## Primer recorrido

1. **Acceso.** Pulsa **Usar demo**. El perfil inicial tiene permisos de administración en la simulación local. No uses tus credenciales habituales.
2. **Resumen.** Los gráficos de estado y categoría usan los registros visibles en este perfil. Selecciona un segmento o enfoca su leyenda con **Tab** y pulsa **Intro** para abrir las incidencias filtradas.
3. **Incidencias.** Crea una incidencia de prueba, elige su prioridad y asígnala a una persona o un grupo. Cambia entre **Tabla** y **Kanban** sin perder los filtros activos. Puedes arrastrar la tarjeta a otra columna; desde teclado o móvil, cambia el estado en el detalle. Abre el historial para ver el cambio.
4. **Análisis y Empresa.** Cambia el período de análisis a 7, 30 o 90 días. En la vista **Empresa**, accesible al administrador de la demo, se pueden revisar métricas por persona y administrar empleados y grupos. Las métricas se calculan con los datos locales disponibles; los estados sin eventos no equivalen a mediciones reales de rendimiento.
5. **Mensajes.** Abre o crea un chat de prueba y comparte una incidencia. Las imágenes y PDF pequeños, menciones y reacciones se guardan en la demo. Cada usuario simulado tiene su propio estado de lectura, pero no se envían mensajes entre equipos.
6. **Preferencias.** Desde el perfil abre **Configuración** para cambiar tema, texto, zona horaria o notificaciones. Los avisos nativos o del navegador dependen de la plataforma y de sus permisos. RYO no ofrece entrega push con todos los clientes cerrados.

## Datos y copias

En **Configuración → Datos** puedes exportar e importar el estado en JSON. Exporta una copia antes de restablecer la demo, cambiar de equipo, cambiar de perfil de navegador o pasar de una copia portable a una instalada.

- **Importar sustituye** el estado local actual. Conserva una exportación antes de importar y utiliza exclusivamente archivos de una demo de confianza.
- La información pertenece al perfil y al origen web. `127.0.0.1:4173` y `127.0.0.1:4174` no comparten datos. Tampoco se comparten con otro navegador o dispositivo.
- Los adjuntos consumen cuota de almacenamiento local; RYO limita cada selección a unos 2 MB. Un navegador puede imponer además su propia cuota total.
- No compartas exportaciones de una demo que contenga información privada. No hay un servicio de copias ni de recuperación de cuentas.
