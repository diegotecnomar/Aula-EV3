#!/bin/sh
# Instala una regla limitada al EV3 con firmware estándar.
set -eu
if [ "$(id -u)" -ne 0 ]; then
  if command -v pkexec >/dev/null 2>&1; then
    exec pkexec /bin/sh "$(cd -- "$(dirname -- "$0")" && pwd)/$(basename -- "$0")"
  fi
  echo 'Ejecuta este archivo con sudo para instalar el permiso USB del EV3.' >&2
  exit 1
fi
printf '%s\n' 'SUBSYSTEM=="hidraw", ATTRS{idVendor}=="0694", ATTRS{idProduct}=="0005", TAG+="uaccess"' > /etc/udev/rules.d/70-aula-ev3.rules
rm -f /etc/udev/rules.d/99-aula-ev3.rules
udevadm control --reload-rules
udevadm trigger --subsystem-match=hidraw --action=add
udevadm settle
echo 'Permiso USB del EV3 configurado. Desconecta y vuelve a conectar el cable USB.'
