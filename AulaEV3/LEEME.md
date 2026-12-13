# Aula EV3

Adaptación educativa de EV3 Block Lab 0.27.0, de davinichi. Incluye un editor de bloques, transferencia al ladrillo y monitor de los sensores reales. La interfaz principal, los ejemplos y el monitor de sensores se han revisado en español. Los manuales originales y parte de la ayuda avanzada conservan su idioma original. Los proyectos previamente guardados conservan los textos y nombres que contienen.

## Abrir el programa

Extrae el ZIP completo en una carpeta. Conserva juntos los archivos de inicio y la carpeta dist.

- **Windows.** Ejecuta Iniciar-Windows.exe. Si tu navegador habitual no admite WebHID, abre http://localhost:8765/ en Chrome.
- **EducaAndOS y otros Linux de 64 bits (x86_64).** Ejecuta `Iniciar-Linux.sh`, o abre una terminal en esta carpeta y ejecuta `./Iniciar-Linux.sh`. Se abre una ventana propia: el motor Electron está incluido y no necesitas instalar ni abrir un navegador. Conserva juntas las carpetas `desktop`, `dist` y `runtime-linux-x64`.
- **macOS.** El motor incluido es solo para Linux x86_64. Para usar la versión web, ejecuta `python3 -m http.server 8765 --bind 127.0.0.1 --directory dist` y abre http://localhost:8765/ en un navegador compatible.

Cierra la ventana de Aula EV3 para salir. En Linux los datos de autoguardado se guardan en el perfil local del usuario, no en la carpeta portable; utiliza **Guardar** para llevarte tus proyectos.

## Probar un sensor

1. Cierra EV3 Classroom y conecta el ladrillo encendido con un cable mini-USB de datos al puerto PC.
2. En la aplicación, abre **EV3 conectado**. Selecciona **Cable USB**, pulsa **Conectar** y elige el EV3 en la ventana de la aplicación.
3. Pulsa **Sensores activos** y activa **Actualizar automáticamente**. Cambia la posición del sensor y comprueba la lectura en la entrada correspondiente.
4. Usa **Guardar** para descargar una copia editable del proyecto y **Transferir y verificar** para guardar un ejecutable en el EV3.

La conexión USB usa WebHID integrado en Electron. Si Linux no ofrece el EV3 o deniega el acceso, el coordinador TIC debe comprobar los permisos del dispositivo USB; Bluetooth también puede requerir permisos del puerto serie. El paquete no requiere instalar la aplicación ni sustituir el firmware. No se ha comprobado el acceso físico al EV3 ni las restricciones del equipo del instituto.

## Origen y licencia

Aula EV3 es una adaptación educativa de EV3 Block Lab. Conserva el compilador, la comunicación con el ladrillo, el editor Blockly y los formatos de proyecto del proyecto original. Se han modificado la presentación, los iconos de categorías, la localización, el acceso a los sensores y el inicio portable. Los archivos editables se guardan en formato .ev3lab.

Código original de davinichi. La licencia educativa completa está en dist/LICENSE.txt y las atribuciones de terceros en dist/THIRD_PARTY.txt y dist/vendor/LICENSE.

https://github.com/davinichi/ev3-block-lab

Para funcionar sin instalación ni permisos de administrador en distribuciones que restringen el aislamiento de Chromium, el lanzador usa `--no-sandbox`. Esto desactiva el aislamiento de procesos de Chromium; abre solamente proyectos y contenidos de confianza.

La versión de escritorio para Linux incluye Electron 45.7.0. Sus licencias están en `runtime-linux-x64/LICENSE` y `runtime-linux-x64/LICENSES.chromium.html`.

### Permiso USB en Linux

Si el EV3 aparece pero no se puede abrir, ejecuta `./Configurar-USB-Linux.sh` y autoriza con la contraseña de administrador. Instala una regla udev para el EV3 estándar (0694:0005). Desconecta y vuelve a conectar el cable. Esta configuración se aplica una vez en cada ordenador Linux y no viaja con la carpeta portable.

### Bluetooth directo experimental (Linux)

En la aplicación de escritorio para Linux, selecciona «Bluetooth directo (experimental, Linux)», introduce la dirección Bluetooth que aparece en los ajustes del dispositivo emparejado y pulsa Conectar. Usa Python 3 y un socket RFCOMM directo, sin crear `/dev/rfcomm0` ni ejecutar `sudo rfcomm bind`. El EV3 debe estar encendido y emparejado; el acceso sigue sujeto a las políticas Bluetooth del equipo. Esta modalidad aún no se ha verificado con un EV3 físico ni en equipos del instituto. Las conexiones USB y Bluetooth mediante puerto serie siguen disponibles.
