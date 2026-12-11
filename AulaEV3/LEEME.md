# Aula EV3 · Inicio rápido

Extrae todo el ZIP antes de abrir la aplicación.

## Linux x86_64

Ejecuta `Iniciar-Linux.sh`. Si no se abre con doble clic, abre una terminal en esta carpeta y ejecuta:

```bash
chmod +x Iniciar-Linux.sh
./Iniciar-Linux.sh
```

La aplicación incluye su propio motor y no requiere un navegador instalado. El lanzador utiliza `--no-sandbox`: abre solo proyectos y contenidos de confianza. Si Linux no permite abrir el EV3 por USB, un administrador puede ejecutar una vez `./Configurar-USB-Linux.sh` y volver a conectar el cable. La configuración depende de cada ordenador.

## Windows

Ejecuta `Iniciar-Windows.exe` y mantén abierta su ventana. Se abrirá `http://localhost:8765/`; utiliza Chrome o Chromium para conectar el robot por USB.

## Conectar y guardar

Enciende el EV3 con el firmware estándar, conecta un cable USB de datos, pulsa **EV3 desconectado** y luego **Conectar**. El botón **Enviar al robot** transfiere y verifica el programa. Usa **Guardar** para conservar el proyecto editable en un archivo `.ev3lab`.

Bluetooth es experimental: Linux puede necesitar un puerto serie RFCOMM y permisos adicionales.

Aula EV3 es una adaptación educativa de EV3 Block Lab de davinichi. La licencia está en `dist/LICENSE.txt` y las atribuciones de terceros en `dist/THIRD_PARTY.txt`. Los archivos del motor Electron, cuando se incluyen, contienen sus propias licencias.
