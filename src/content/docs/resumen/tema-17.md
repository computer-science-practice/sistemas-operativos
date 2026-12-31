---
title: 'Tema 17. Cómo se guarda un archivo en el disco'
description: Resumen del tema 17 de Sistemas Operativos para repasar.
sidebar:
  label: '17. Cómo se guarda un archivo en el disco'
  order: 17
---

- El disco se reparte en **bloques** de 4 KB. El último casi nunca se llena.
- Bloque de un byte: se divide la posición entre 4096.
- **Seguidos**: rápido, pero con huecos. **FAT**: una tabla dice cuál es el siguiente.
- **Inodo**: 12 directos, y un indirecto simple, uno doble y uno triple. En un bloque caben 1024 números.
- ext4 guarda **extensiones**: desde dónde y cuántos bloques seguidos.
- Superbloque, mapas de bits, tabla de inodos y datos.
- `ls -l` da el **tamaño**; `du`, el **espacio** que gasta.
- El **diario** apunta los cambios antes de hacerlos.
- **Montar** es colgar un disco de una carpeta.
