---
title: 'Tema 13. Memoria virtual: fallos de página y reemplazo'
description: Resumen del tema 13 de Sistemas Operativos para repasar.
sidebar:
  label: '13. Memoria virtual: fallos de página y reemplazo'
  order: 13
---

- **Memoria virtual**: solo está en memoria lo que se usa; lo demás, en el disco.
- **Fallo de página**: la página es del proceso, pero no está. El núcleo la trae y la instrucción se repite.
- Leve, sin disco; **grave**, con disco. Tiempo medio = (1 − f) · m + f · d.
- **FIFO** echa la que entró antes; **LRU**, la que lleva más sin usarse. En LRU, un acierto también cuenta.
- **Belady**: con FIFO, más marcos pueden dar más fallos.
- Echar una página modificada cuesta el doble.
- **Hiperpaginación**: falta sitio y el ordenador solo mueve páginas.
