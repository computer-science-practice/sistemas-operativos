---
title: 'Tema 21. Mutex, variables de condición y problemas clásicos'
description: Resumen del tema 21 de Sistemas Operativos para repasar.
sidebar:
  label: '21. Mutex, variables de condición y problemas clásicos'
  order: 21
---

- **Mutex**: lo abre el mismo que lo cierra. Uno por cada dato compartido.
- **Variable de condición**: `wait` suelta el mutex y duerme de una vez; al volver, lo tiene otra vez.
- Siempre: mutex, `while (no se puede) wait`, cambiar el dato, avisar, soltar.
- La condición **no recuerda** avisos; un semáforo, sí.
- `signal`, a uno; `broadcast`, a todos.
- **Productor y consumidor**: `huecos` = N, `llenos` = 0 y `m` = 1. Primero el que cuenta.
- **Lectores y escritores**: varios leen o uno escribe. Cuidado con el **hambre**.
- **Filósofos**: si todos cogen el mismo lado, nadie come. Basta que uno vaya al revés.
