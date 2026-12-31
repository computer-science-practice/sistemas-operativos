---
title: 'Topic 3. Commands, files and permissions'
description: Summary of Operating Systems topic 3 for revision.
sidebar:
  label: '3. Commands, files and permissions'
  order: 3
---

A command: name, [[opciones]] and arguments ([[orden-de-la-terminal]]). [[mayusculas-y-espacios|Upper case and spaces]] matter.

## Moving and looking

| Command | What it does |
|---|---|
| `pwd`, `cd` | Say and change the [[carpeta-actual]] |
| `ls -la` | What there is, with details and [[archivos-ocultos\|hidden files]] ([[orden-ls]], [[leer-ls-l]]) |
| `cat`, `less` | [[ver-un-archivo\|View a file]] |
| `find folder -name "*.log"` | [[buscar-con-find\|Search]] inside too |

[[ruta-absoluta-y-relativa]]: with `/` in front or without. `.` is here and `..`, up ([[punto-y-dos-puntos]]).

## Changing

| Command | What it does |
|---|---|
| `mkdir -p`, `touch` | [[crear-archivos-y-carpetas\|Create]] |
| `cp`, `cp -r` | [[copiar\|Copy]] |
| `mv` | [[mover-y-cambiar-el-nombre\|Move or rename]] |
| `rm`, `rmdir`, `rm -r` | [[borrar\|Delete]], with no bin |

The [[comodines]] `*`, `?` and `[ ]` are [[quien-cambia-los-comodines|replaced by the shell]]. With spaces, [[comillas-en-la-terminal|quotes]].

## Permissions

- `rwx` for owner, group and others ([[permisos]]). Only [[que-permisos-se-miran|one group of three counts]].
- On a folder: `r`, see names; `w`, create and [[borrar-depende-de-la-carpeta|delete]]; `x`, enter.
- [[permisos-en-octal|Octal]]: r = 4, w = 2, x = 1.
- `chmod 640` sets all of them; `chmod g+w` changes one ([[chmod]]). The [[umask]] removes permissions from anything new.

## Commands

They are looked for in PATH ([[donde-estan-las-ordenes]]). Yours, with `./` and the `x` permission ([[ejecutar-un-programa-propio]]).
