---
title: 'Tema 15. Usar archivos desde C'
description: Resumen del tema 15 de Sistemas Operativos para repasar.
sidebar:
  label: '15. Usar archivos desde C'
  order: 15
---

- `open` da un **descriptor**: el número libre más bajo. Con `O_CREAT` hacen falta los permisos.
- `read` da los bytes leídos, 0 al final y −1 si falla. Se lee en un **bucle** y se escriben los `n` leídos.
- `lseek` cambia la **posición**. `O_APPEND` escribe siempre al final, sin pisar a otros.
- Dos `open`, dos posiciones; con `dup2` y `fork`, la misma.
- `dup2(fd, 1)` redirige la salida: se hace en el hijo, antes de `exec`.
- `printf` tiene búfer y `write` no: mejor no mezclarlos.
- `O_CREAT | O_EXCL` crea sin pisar.
