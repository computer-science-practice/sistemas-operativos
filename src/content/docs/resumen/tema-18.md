---
title: 'Tema 18. Tuberías desde C'
description: Resumen del tema 18 de Sistemas Operativos para repasar.
sidebar:
  label: '18. Tuberías desde C'
  order: 18
---

- `pipe(t)`: se lee de `t[0]` y se escribe en `t[1]`. Se crea **antes** de `fork`.
- Cada proceso cierra el extremo que no usa.
- `read` espera si está vacía. Da **0** cuando nadie puede escribir.
- `write` espera si está llena (64 KB). Si nadie puede leer, llega `SIGPIPE`.
- Son bytes seguidos, no mensajes. Hasta 4096 bytes no se mezclan.
- `a | b`: `pipe`, dos `fork`, `dup2` en cada hijo, 6 `close` y `exec`.
- $n$ órdenes: $n$ procesos y $n - 1$ tuberías.
- `mkfifo`: tubería con nombre, para procesos sin parentesco.
