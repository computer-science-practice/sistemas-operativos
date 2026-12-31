---
title: 'Tema 12. Paginación'
description: Resumen del tema 12 de Sistemas Operativos para repasar.
sidebar:
  label: '12. Paginación'
  order: 12
---

- **Página**: trozo virtual. **Marco**: trozo físico del mismo tamaño, normalmente 4 KiB.
- La **tabla de páginas** de cada proceso dice en qué marco está cada página.
- Página = dirección / tamaño; desplazamiento = resto. Física = marco × tamaño + desplazamiento.
- Con 4 KiB, el desplazamiento son las tres últimas cifras hexadecimales.
- La **TLB** guarda las últimas traducciones: tiempo medio = t + m + fallos · m.
- Una tabla de **varios niveles** solo guarda los trozos que se usan.
- Sin fragmentación externa, pero con interna. Se pueden compartir marcos.
