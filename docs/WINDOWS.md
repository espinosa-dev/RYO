# Windows: instalador, actualizaciones y publicación

[Inicio del repositorio](../README.md) · [Plan de pruebas](../TESTING.md)

## Instalar y actualizar

Descarga **RYO-Setup.exe** desde [GitHub Releases](https://github.com/espinosa-dev/RYO/releases) y abre RYO desde Inicio. Si una copia antigua seguía anclada, desánclala y vuelve a anclar la que acaba de crear el instalador. Antes de alternar entre una copia instalada y otra portable, exporta la demo y cierra RYO: ambas ediciones de escritorio necesitan el puerto `4174`.

El instalador de **Windows x64** deja `Update.exe` junto a las carpetas versionadas de Squirrel.Windows. No se abre manualmente: al arrancar **RYO**, Electron lo usa para consultar versiones estables del repositorio por medio del [servicio de actualizaciones de Electron](https://www.electronjs.org/docs/latest/tutorial/updates#using-updateelectronjsorg). Si descarga una nueva versión, el usuario decide entre **Actualizar y reiniciar** y **Ahora no**. Si la comprobación falla o no hay red, la aplicación sigue disponible. El mecanismo no realiza `git pull` ni distribuye commits sin un release.

La copia portable empaquetada y la ejecución de desarrollo con `npm start` no usan `Update.exe`.

[**RYO 1.1.0**](https://github.com/espinosa-dev/RYO/releases/tag/v1.1.0) se ofrece como instalador de demostración sin firma Authenticode. Windows puede mostrar un aviso o bloquearlo. Si sucede, no cambies la configuración de seguridad: utiliza la [opción desde el código fuente](../README.md#desde-el-código-fuente).

Para verificar una descarga de `v1.1.0`, compara el resultado de `Get-FileHash .\RYO-Setup.exe -Algorithm SHA256` con la línea correspondiente del archivo `SHA256SUMS.txt` del release. La coincidencia comprueba que la descarga es idéntica al archivo publicado, no sustituye la firma de un editor.

## Construir en Windows x64

Usa Node.js 22.12 o posterior. El siguiente comando genera una compilación local de prueba sin publicarla:

```powershell
npm ci
npm run check
npm test
npm run package:installer
```

La carpeta `dist/installer/vX.Y.Z/release/` contiene:

| Archivo | Función |
| --- | --- |
| `RYO-Setup.exe` | Instalador para el usuario final. |
| `RYO-X.Y.Z-full.nupkg` | Paquete que consume Squirrel.Windows. |
| `RELEASES` | Manifiesto del paquete, con nombre, tamaño en bytes y hash. |

El ejecutable de la app incluye el icono `assets/ryo-favicon.ico`; el instalador usa ese mismo recurso. Para una copia sin instalación, `npm run package:win` genera `dist/portable/vX.Y.Z/RYO-win32-x64/RYO.exe`. Estos comandos no sobrescriben salidas existentes. Guarda cualquier compilación de prueba en otra carpeta antes de reconstruir una misma versión.

## Checklist de publicación

1. Prepara una versión estable `X.Y.Z` en `package.json` y `package-lock.json` desde un árbol de trabajo limpio; como ejemplo, `npm version patch --no-git-tag-version`. Repite las pruebas y verifica qué commit se va a etiquetar.
2. Configura una credencial autorizada de **firma Authenticode** en el entorno de compilación. El script de distribución requiere `RYO_SIGN_PARAMS` y pasa sus argumentos a la herramienta de firma. Consulta la [guía de firma de Electron](https://www.electronjs.org/docs/latest/tutorial/code-signing) y la [configuración de electron-winstaller](https://github.com/electron/windows-installer#usage). No guardes certificados, contraseñas ni argumentos sensibles en Git. Empaqueta desde Windows x64 con `npm run package:installer -- --release`.
3. Comprueba las firmas vigentes del instalador y del ejecutable contenido en el paquete. Comprueba además, con `Get-FileHash -Algorithm SHA1` y `Get-Item`, que el hash y el tamaño del `.nupkg` coinciden con la línea de `RELEASES`. El hash del manifiesto detecta corrupción; no sustituye la firma.
4. Etiqueta el commit correcto con `vX.Y.Z`. Adjunta los **tres archivos de la misma compilación** a un release público estable en `espinosa-dev/RYO`. Un tag por sí solo no activa el actualizador. No selecciones «pre-release» si quieres ofrecerla al canal estable, ni sustituyas activos de una versión anterior.
5. Desde una instalación anterior, verifica que se detecta la nueva versión, conserva los datos y reinicia solo al aceptar. Prueba también aplazar la actualización y abrir la app sin red. Un primer release permite instalar la app; la prueba en vivo de una actualización necesita dos versiones compatibles publicadas.

No se publica nada al ejecutar los scripts locales. Un binario sin firma puede disparar Windows SmartScreen y no debe presentarse como verificado por un editor.
