---
title: 'Tema 11. La memoria de un proceso'
description: Resumen del tema 11 de Sistemas Operativos para repasar.
sidebar:
  label: '11. La memoria de un proceso'
  order: 11
---

- Un programa usa direcciones **virtuales**; la **MMU** las cambia por **físicas**.
- Zonas: código, datos, *bss* (a 0), **montón** (`malloc`), bibliotecas y **pila** (locales).
- `malloc` reparte trozos que la biblioteca pide al núcleo con `brk` o `mmap`.
- Fallos: **fuga**, usar tras `free`, `free` doble, salirse de la tabla, desbordar la pila.
- `Segmentation fault`: dirección fuera de las zonas o escribir donde no se puede.
- Trozo seguido: física = virtual + **base**, si es menor que el **límite**.
- Primer, mejor y peor ajuste. Fragmentación **externa** (huecos sueltos) e **interna** (lo que sobra dentro).
