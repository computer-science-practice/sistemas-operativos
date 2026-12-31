---
title: 'Tema 14. Entrada y salida'
description: Resumen del tema 14 de Sistemas Operativos para repasar.
sidebar:
  label: '14. Entrada y salida'
  order: 14
---

- **Controladora**: el circuito del aparato. **Driver**: el trozo del núcleo que la usa.
- Dispositivos de **bloques** (disco) y de **caracteres** (teclado). En Linux son archivos de `/dev`.
- **Espera activa**: preguntar sin parar. **Interrupciones**: el aparato avisa. **DMA**: copia él y avisa una vez.
- Un **búfer** junta velocidades distintas. `write` acaba antes de llegar al disco: `fsync` espera de verdad.
- Llamadas **bloqueantes**, **no bloqueantes** y **asíncronas**. `poll` espera a varias.
- Disco de platos: búsqueda + media vuelta + transferencia.
