---
title: 'Tema 3. Órdenes, archivos y permisos'
description: Resumen del tema 3 de Sistemas Operativos para repasar.
sidebar:
  label: '3. Órdenes, archivos y permisos'
  order: 3
---

Una orden: nombre, [[opciones]] y argumentos ([[orden-de-la-terminal]]). Cuentan las [[mayusculas-y-espacios|mayúsculas y los espacios]].

## Moverse y mirar

| Orden | Qué hace |
|---|---|
| `pwd`, `cd` | Dice y cambia la [[carpeta-actual]] |
| `ls -la` | Lo que hay, con detalles y [[archivos-ocultos\|ocultos]] ([[orden-ls]], [[leer-ls-l]]) |
| `cat`, `less` | [[ver-un-archivo\|Ver un archivo]] |
| `find carpeta -name "*.log"` | [[buscar-con-find\|Buscar]] también dentro |

[[ruta-absoluta-y-relativa]]: con `/` delante o sin ella. `.` es aquí y `..`, arriba ([[punto-y-dos-puntos]]).

## Cambiar

| Orden | Qué hace |
|---|---|
| `mkdir -p`, `touch` | [[crear-archivos-y-carpetas\|Crear]] |
| `cp`, `cp -r` | [[copiar\|Copiar]] |
| `mv` | [[mover-y-cambiar-el-nombre\|Mover o cambiar el nombre]] |
| `rm`, `rmdir`, `rm -r` | [[borrar\|Borrar]], sin papelera |

Los [[comodines]] `*`, `?` y `[ ]` los [[quien-cambia-los-comodines|cambia el shell]]. Con espacios, [[comillas-en-la-terminal|comillas]].

## Permisos

- `rwx` para dueño, grupo y demás ([[permisos]]). Solo [[que-permisos-se-miran|cuenta un grupo de tres]].
- En una carpeta: `r`, ver nombres; `w`, crear y [[borrar-depende-de-la-carpeta|borrar]]; `x`, entrar.
- [[permisos-en-octal|Octal]]: r = 4, w = 2, x = 1.
- `chmod 640` pone todos; `chmod g+w` cambia uno ([[chmod]]). La [[umask]] quita permisos a lo nuevo.

## Órdenes

Se buscan en PATH ([[donde-estan-las-ordenes]]). Las tuyas, con `./` y permiso `x` ([[ejecutar-un-programa-propio]]).
