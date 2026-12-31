---
title: 'Tema 7. Crear procesos: fork, exec y wait'
description: Resumen del tema 7 de Sistemas Operativos para repasar.
sidebar:
  label: '7. Crear procesos: fork, exec y wait'
  order: 7
---

- `fork()` crea un **hijo**, copia del padre. Devuelve 0 en el hijo, el PID del hijo en el padre y −1 si falla.
- Cada uno tiene **su** memoria. Linux la copia página a página, solo al escribir.
- No se sabe quién sigue antes. Con $n$ `fork` seguidos hay $2^n$ procesos.
- `wait` bloquea al padre hasta que acaba **un** hijo. `WEXITSTATUS` da su estado de salida.
- **Zombi**: acabado y sin esperar. **Huérfano**: sin padre; lo adopta el proceso 1.
- `exec` cambia el programa del proceso y, si sale bien, **no vuelve**.
- Un *shell* hace `fork`, `exec` en el hijo y `wait` en el padre.
