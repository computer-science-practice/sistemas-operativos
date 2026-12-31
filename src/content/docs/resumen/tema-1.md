---
title: 'Tema 1. Qué es un sistema operativo y cómo se organiza'
description: Resumen del tema 1 de Sistemas Operativos para repasar.
sidebar:
  label: '1. Qué es un sistema operativo y cómo se organiza'
  order: 1
---

El [[sistema-operativo]] está entre los programas y el hardware: facilita su uso y lo reparte.

- **Abstracciones** ([[abstracciones-del-sistema]]): proceso (procesador), espacio de direcciones (memoria) y archivo (disco).
- **[[mecanismo-y-politica]]**: cómo se hace, y con qué criterio.

## Piezas

| Pieza | Qué es |
|---|---|
| [[nucleo]] | La parte que maneja el hardware, siempre en memoria |
| [[driver]] | Sabe manejar un dispositivo concreto |
| Biblioteca | Funciones ya escritas, como `printf` |
| [[shell]] | Lee lo que pides y pone en marcha programas |
| [[demonio]] | Programa en segundo plano |

Orden de las capas ([[capas-del-sistema]]): programas, bibliotecas, llamadas al sistema, núcleo, hardware. Una [[distribucion]] junta el núcleo Linux y todo lo demás.

## Tipos de núcleo

- **[[nucleo-monolitico]]**: todo dentro; rápido, pero un driver que falla puede parar el sistema. Linux, con [[modulos-del-nucleo]].
- **[[micronucleo]]**: lo mínimo dentro; más mensajes, y los fallos quedan aislados.
- **[[nucleo-hibrido]]**: Windows y macOS.

## Repartir el tiempo

[[procesamiento-por-lotes]] (uno detrás de otro) → [[multiprogramacion]] (cambia cuando uno espera) → [[tiempo-compartido]] (también cuando acaba el turno). Cada uso pide lo suyo ([[sistemas-para-cada-uso]]).

## Arranque

Firmware → cargador → núcleo → [[primer-proceso]] (número 1) → servicios. Ver [[arranque]].

## Virtual

Una [[maquina-virtual]] tiene su propio núcleo; un [[contenedor]] usa el del anfitrión.
