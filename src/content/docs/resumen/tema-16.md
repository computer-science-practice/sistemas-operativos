---
title: 'Tema 16. Directorios, enlaces y protección'
description: Resumen del tema 16 de Sistemas Operativos para repasar.
sidebar:
  label: '16. Directorios, enlaces y protección'
  order: 16
---

- **Inodo**: la ficha del archivo, sin el nombre. **Carpeta**: lista de nombres con su inodo.
- **Enlace duro** (`ln`): otro nombre del mismo inodo. `rm` quita un nombre; el archivo se borra al llegar a 0.
- **Enlace simbólico** (`ln -s`): un archivo con una ruta. Puede quedar roto. Si es relativa, cuenta desde donde está el enlace.
- `mv` en el mismo disco no copia. `rename` cambia de una vez.
- El permiso se mira al **abrir**.
- **setuid**: se ejecuta como el dueño. ***Sticky***: cada uno borra solo lo suyo.
- ACL: la lista va con el archivo. Capacidades: van con quien las usa.
- **Mínimo privilegio**: solo los permisos necesarios.
