#!/bin/sh
set -eu
cd -- "$(dirname -- "$0")"
if [ "$(uname -m)" != x86_64 ]; then
  printf '%s\n' 'Esta versión portable necesita Linux x86_64 (64 bits).'
  exit 1
fi
unset ELECTRON_RUN_AS_NODE
exec ./runtime-linux-x64/electron --no-sandbox ./desktop/main.js "$@"
