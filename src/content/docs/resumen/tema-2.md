---
title: 'Tema 2. Modo usuario, modo núcleo y llamadas al sistema'
description: Resumen del tema 2 de Sistemas Operativos para repasar.
sidebar:
  label: '2. Modo usuario, modo núcleo y llamadas al sistema'
  order: 2
---

## Dos modos

| | [[modo-usuario-y-modo-nucleo\|Modo usuario]] | Modo núcleo |
|---|---|---|
| Quién | Los programas | El núcleo |
| [[instrucciones-privilegiadas]] | Prohibidas | Permitidas |
| [[memoria-protegida\|Memoria]] | La del proceso | Toda |

Al núcleo se entra por tres puertas ([[entradas-al-nucleo]]): llamada al sistema, excepción e interrupción.

## Llamada al sistema

Función de la biblioteca → número en `rax` y argumentos → `syscall` → el núcleo comprueba y trabaja → resultado en `rax` → vuelta. Ver [[pasos-de-una-llamada]].

- El núcleo [[comprobar-los-argumentos|comprueba los argumentos]].
- `write` es un [[funcion-envoltorio|envoltorio]]. `printf` usa un [[bufer-de-la-biblioteca|búfer]].
- Cuesta cientos de nanosegundos ([[coste-de-una-llamada]]): mejor pocas llamadas grandes.
- [[cambio-de-modo|Cambiar de modo]] no es cambiar de proceso.

## Errores

Si devuelve -1, el motivo está en `errno` ([[errores-y-errno]]). Solo vale justo después de un fallo ([[cuando-mirar-errno]]).

## Ayuda

[[paginas-del-manual|Manual]]: 1, órdenes; 2, llamadas; 3, funciones. [[strace]] enseña las llamadas que hace un programa. [[posix]] es la norma común de los Unix.
