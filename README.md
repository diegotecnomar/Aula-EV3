# Aula EV3 · TajoLabXXV

Editor educativo en español para crear programas por bloques, transferirlos a un LEGO MINDSTORMS EV3 y consultar sensores y motores. Es una adaptación de [EV3 Block Lab](https://github.com/davinichi/ev3-block-lab), creado por davinichi; no es una aplicación oficial de LEGO.

## Descarga e inicio

Abre la sección **Releases** de este repositorio y descarga el ZIP correspondiente a tu sistema desde **Assets**. Extrae el ZIP completo antes de ejecutar el programa.

### Linux de 64 bits (x86_64)

1. Descarga `Aula_EV3_Linux_x86_64.zip` y extrae su contenido.
2. En la carpeta `AulaEV3`, ejecuta `Iniciar-Linux.sh`. Si tu escritorio no permite abrirlo con doble clic, abre una terminal en esa carpeta y escribe:

   ```bash
   chmod +x Iniciar-Linux.sh
   ./Iniciar-Linux.sh
   ```

3. Se abre una ventana propia. El motor de la aplicación está incluido: no hace falta instalar Chrome ni usar Firefox. Mantén juntas las carpetas `dist`, `desktop` y `runtime-linux-x64`.

El lanzador usa `--no-sandbox` para funcionar en sistemas Linux que restringen el aislamiento de Chromium. Esto desactiva ese aislamiento: usa proyectos y contenidos de confianza.

### Windows

1. Descarga `Aula_EV3_Windows_portable.zip` y extrae su contenido.
2. En la carpeta `AulaEV3`, ejecuta `Iniciar-Windows.bat`. Se abre una ventana propia y no es necesario instalar ni abrir Chrome.
3. Mantén juntas las carpetas `dist`, `desktop` y `runtime-win32-x64`. La aplicación ofrece conexión USB y Bluetooth mediante puerto serie COM. Bluetooth directo experimental está disponible solamente en Linux.

La versión de Windows no se ha probado aún con un EV3 físico.

## Conectar el EV3

1. Enciende el EV3 con el firmware estándar de LEGO, conecta un cable mini-USB **de datos** al puerto PC y cierra otros programas que usen el robot.
2. Pulsa **EV3 desconectado**, selecciona **Cable USB** y pulsa **Conectar**. Elige el robot si aparece una ventana de selección.
3. Usa **Leer valores** o **Actualizar automáticamente** para consultar las entradas y los motores. Guarda regularmente una copia editable con **Guardar**.
4. Pulsa **Enviar al robot** para transferir y verificar el programa. La transferencia no lo ejecuta automáticamente; selecciónalo en el EV3 para iniciarlo.

Si Linux detecta el robot pero no permite abrirlo, un administrador puede ejecutar una vez por ordenador `./Configurar-USB-Linux.sh`. La regla se limita al EV3 estándar; después, desconecta y vuelve a conectar el cable. Si no tienes acceso de administrador, consulta al responsable TIC. El acceso depende de la configuración de cada equipo.

En la aplicación Linux está disponible **Bluetooth directo (experimental)**: empareja el EV3, selecciona esta opción e introduce su dirección Bluetooth. Necesita Python 3 y acceso a Bluetooth; no requiere crear manualmente un puerto RFCOMM. La conexión se ha probado con un EV3, pero aún no en los equipos del instituto.

La conexión Bluetooth mediante puerto serie también está disponible: empareja primero el EV3 desde el sistema. En Linux puede ser necesario configurar un puerto serie RFCOMM y sus permisos. Su funcionamiento depende del equipo y no está verificado en todas las configuraciones.

## Guardado y seguridad

El autoguardado pertenece al perfil del usuario y al equipo; para trasladar proyectos utiliza **Guardar** y conserva el archivo `.ev3lab`. Al cerrar la aplicación no se modifica el firmware del EV3.

## Código y licencias

El directorio `AulaEV3` contiene la aplicación y sus lanzadores. El archivo [LICENSE.txt](LICENSE.txt) conserva la licencia original **Block Lab Educational Use License 1.0**, que permite el uso, la modificación y la redistribución gratuita con fines educativos bajo sus condiciones; no es una licencia de código abierto según la definición de la OSI. Conserva los avisos y consulta también [las atribuciones de terceros](AulaEV3/dist/THIRD_PARTY.txt) y [las licencias de Blockly](AulaEV3/dist/vendor/LICENSE). El motor Electron y sus licencias se incluyen en los paquetes de Linux y Windows.

Aula EV3 modifica la interfaz, las traducciones, el acceso a sensores y los lanzadores de EV3 Block Lab. Los manuales originales y parte de la ayuda avanzada pueden estar en japonés o inglés.
