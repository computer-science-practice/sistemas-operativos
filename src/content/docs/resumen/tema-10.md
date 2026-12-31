---
title: 'Tema 10. Señales'
description: Resumen del tema 10 de Sistemas Operativos para repasar.
sidebar:
  label: '10. Señales'
  order: 10
---

- **Señal**: un aviso con un número que llega en cualquier momento.
- El proceso hace lo de por defecto, la ignora o la atiende con un **manejador**. `SIGKILL` y `SIGSTOP` no se pueden evitar.
- `kill PID` pide que acabe (`SIGTERM`); `kill -9`, a la fuerza y como último recurso.
- `$?` es 128 + el número de la señal que lo acabó.
- El manejador se pone con `sigaction` y solo usa funciones seguras: lo mejor, apuntarlo en una `volatile sig_atomic_t`.
- **Bloquear** retrasa; **ignorar** pierde. Las señales iguales no se cuentan.
- `SIGCHLD` avisa de que ha acabado un hijo: se recogen en un bucle con `WNOHANG`.
