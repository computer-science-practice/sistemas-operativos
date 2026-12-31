---
title: 'Tema 20. Semáforos'
description: Resumen del tema 20 de Sistemas Operativos para repasar.
sidebar:
  label: '20. Semáforos'
  order: 20
---

- **Semáforo**: contador que no baja de 0. `sem_wait` resta o espera; `sem_post` suma y despierta a uno.
- Exclusión mutua: empieza en **1**. n copias: en **n**. Orden: en **0**.
- Un aviso dado antes de tiempo no se pierde.
- Cita: primero avisar y después esperar.
- Alternar: cada uno espera en el suyo y avisa en el del otro.
- Barrera: el último en llegar abre a todos.
- Nunca dormirse en otro semáforo dentro de la región crítica.
- No se sabe a quién despierta `sem_post`.
