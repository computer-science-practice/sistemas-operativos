---
title: 'Tema 22. Interbloqueos'
description: Resumen del tema 22 de Sistemas Operativos para repasar.
sidebar:
  label: '22. Interbloqueos'
  order: 22
---

- **Interbloqueo**: varios se esperan en círculo y nadie avanza.
- Cuatro condiciones a la vez: exclusión mutua, tener y esperar, sin quitar y espera en círculo.
- Con una copia de cada recurso: hay ciclo, hay interbloqueo. Con varias, el ciclo no basta.
- Prevenir, evitar, detectar o no hacer nada.
- Lo más usado: pedirlo todo **siempre en el mismo orden**.
- **Bloqueo activo**: se mueven, pero no avanzan.
- Estado **seguro**: hay un orden en que todos acaban. No seguro no es lo mismo que interbloqueo.
