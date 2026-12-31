---
title: 'Tema 8. Repartir el procesador: la planificación'
description: Resumen del tema 8 de Sistemas Operativos para repasar.
sidebar:
  label: '8. Repartir el procesador: la planificación'
  order: 8
---

- El **planificador** elige quién sigue. **Con expulsión** puede quitar el procesador; sin ella, no.
- **Vuelta**: fin − llegada. **Espera**: tiempo en listo. **Respuesta**: primera vez − llegada.
- **Por llegada**: sencillo; los cortos esperan detrás de los largos (efecto convoy).
- **El más corto primero**: la menor espera media si llegan a la vez; hay que saber cuánto duran, y puede haber inanición.
- **Por turnos**: buena respuesta. Con un quantum enorme es por llegada; con uno minúsculo, todo son cambios.
- Al volver de una espera se va al final de la cola de listos.
- En Linux, *nice* va de −20 (más procesador) a 19 (menos).
