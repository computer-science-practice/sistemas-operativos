---
title: 'Tema 23. Memoria compartida y mensajes'
description: Resumen del tema 23 de Sistemas Operativos para repasar.
sidebar:
  label: '23. Memoria compartida y mensajes'
  order: 23
---

- Los procesos no comparten memoria: se comunican con **memoria compartida** o con **mensajes**.
- `mmap` con `MAP_SHARED | MAP_ANONYMOUS`, antes de `fork`: los dos ven el mismo trozo.
- `MAP_PRIVATE`: lo que se escribe se queda en una copia propia.
- `mmap` de un archivo: se usa como un vector.
- Sin familia por medio: `shm_open`, `ftruncate`, `mmap` y, al final, `shm_unlink`.
- La memoria compartida necesita semáforos; `sem_init(…, 1, …)` es entre procesos.
- Una **cola** guarda mensajes enteros, con prioridad; quien recibe espera si está vacía.
- Muchos datos: memoria compartida. Avisos pequeños: mensajes.
