---
title: 'Tema 19. Condiciones de carrera y exclusión mutua'
description: Resumen del tema 19 de Sistemas Operativos para repasar.
sidebar:
  label: '19. Condiciones de carrera y exclusión mutua'
  order: 19
---

- **Condición de carrera**: el resultado depende del orden. Dato compartido, varios a la vez y uno que escribe.
- `x++` son tres pasos: leer, sumar y escribir. Se puede perder una suma.
- Que las pruebas pasen no demuestra nada: se piensa en **todos** los órdenes.
- **Región crítica**: el código que usa el dato. **Exclusión mutua**: solo uno dentro.
- Se pide exclusión, progreso, espera limitada y no suponer velocidades.
- Una variable cerrojo normal no vale. Los turnos estrictos no dan progreso. Peterson vale para dos, pero no con variables normales.
- Operación **atómica**: de una vez. *Test-and-set*: lee el viejo y pone 1.
- Cerrojo de **giro**: para esperas muy cortas. Si no, mejor **dormir**.
