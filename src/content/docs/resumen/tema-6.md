---
title: 'Tema 6. Qué es un proceso y sus estados'
description: Resumen del tema 6 de Sistemas Operativos para repasar.
sidebar:
  label: '6. Qué es un proceso y sus estados'
  order: 6
---

- **Proceso**: un programa en marcha, con su memoria, sus registros y sus archivos abiertos. Lo identifica su **PID**; el de su padre es el PPID.
- El núcleo guarda de cada uno un **bloque de control** (PCB).
- **Estados**: nuevo, listo (le falta el procesador), en ejecución, bloqueado (le falta un dato) y terminado.
- De bloqueado se pasa a **listo**; de listo no se pasa a bloqueado.
- **Cambio de contexto**: guardar los registros de uno y cargar los de otro. Se pierde $c / (q + c)$ del tiempo.
- Concurrentes: avanzan en el mismo rato. En paralelo: en el mismo instante.
- `ps` los muestra, `/proc` tiene los datos y `&` pone una orden en segundo plano.
