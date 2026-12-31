---
title: 'Tema 9. Hilos'
description: Resumen del tema 9 de Sistemas Operativos para repasar.
sidebar:
  label: '9. Hilos'
  order: 9
---

- **Hilo**: un camino de ejecución dentro de un proceso. Comparten código, variables globales, `malloc` y archivos; cada uno tiene su pila y sus registros.
- Son más baratos que los procesos, pero si uno falla acaba todo.
- `pthread_create` empieza uno y `pthread_join` lo espera. Si `main` vuelve, se acaban todos.
- A cada hilo, **su** dato: no la dirección de la `i` del bucle.
- **Ley de Amdahl**: 1 / ((1 − p) + p / n).
- Para calcular, tantos hilos como procesadores; para esperar, más.
