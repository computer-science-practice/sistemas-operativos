---
title: 'Topic 1. What an operating system is and how it is organised'
description: Summary of Operating Systems topic 1 for revision.
sidebar:
  label: '1. What an operating system is and how it is organised'
  order: 1
---

The [[sistema-operativo|operating system]] sits between programs and hardware: it makes it easier to use and shares it out.

- **Abstractions** ([[abstracciones-del-sistema]]): process (processor), address space (memory) and file (disk).
- **[[mecanismo-y-politica]]**: how it is done, and by what criterion.

## Parts

| Part | What it is |
|---|---|
| [[nucleo]] | The part that handles the hardware, always in memory |
| [[driver]] | Knows how to handle a particular device |
| Library | Functions already written, like `printf` |
| [[shell]] | Reads what you ask for and starts programs |
| [[demonio]] | A program in the background |

Order of the layers ([[capas-del-sistema]]): programs, libraries, system calls, kernel, hardware. A [[distribucion]] puts together the Linux kernel and everything else.

## Types of kernel

- **[[nucleo-monolitico]]**: everything inside; fast, but a failing driver can stop the system. Linux, with [[modulos-del-nucleo]].
- **[[micronucleo]]**: the minimum inside; more messages, and failures stay isolated.
- **[[nucleo-hibrido]]**: Windows and macOS.

## Sharing time

[[procesamiento-por-lotes]] (one after another) → [[multiprogramacion]] (switches when one waits) → [[tiempo-compartido]] (also when the turn runs out). Each use has its own needs ([[sistemas-para-cada-uso]]).

## Start-up

Firmware → loader → kernel → [[primer-proceso]] (number 1) → services. See [[arranque]].

## Virtual

A [[maquina-virtual]] has its own kernel; a [[contenedor]] uses the host's.
