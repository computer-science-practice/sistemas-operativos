---
title: 'Topic 2. User mode, kernel mode and system calls'
description: Summary of Operating Systems topic 2 for revision.
sidebar:
  label: '2. User mode, kernel mode and system calls'
  order: 2
---

## Two modes

| | [[modo-usuario-y-modo-nucleo\|User mode]] | Kernel mode |
|---|---|---|
| Who | Programs | The kernel |
| [[instrucciones-privilegiadas]] | Forbidden | Allowed |
| [[memoria-protegida\|Memory]] | The process's own | All of it |

There are three doors into the kernel ([[entradas-al-nucleo]]): system call, exception and interrupt.

## System call

Library function → number in `rax` and arguments → `syscall` → the kernel checks and works → result in `rax` → return. See [[pasos-de-una-llamada]].

- The kernel [[comprobar-los-argumentos|checks the arguments]].
- `write` is a [[funcion-envoltorio|wrapper]]. `printf` uses a [[bufer-de-la-biblioteca|buffer]].
- It costs hundreds of nanoseconds ([[coste-de-una-llamada]]): a few big calls are better.
- [[cambio-de-modo|Switching mode]] is not switching process.

## Errors

If it returns -1, the reason is in `errno` ([[errores-y-errno]]). It is only valid right after a failure ([[cuando-mirar-errno]]).

## Help

[[paginas-del-manual|Manual]]: 1, commands; 2, calls; 3, functions. [[strace]] shows the calls a program makes. [[posix]] is the common standard of Unix systems.
