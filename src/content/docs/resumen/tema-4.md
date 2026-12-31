---
title: 'Tema 4. Redirecciones, tuberías y filtros'
description: Resumen del tema 4 de Sistemas Operativos para repasar.
sidebar:
  label: '4. Redirecciones, tuberías y filtros'
  order: 4
---

## Canales

0, entrada; 1, salida; 2, errores ([[entradas-y-salidas-estandar]]).

| Se escribe | Qué hace |
|---|---|
| `> f`, `>> f` | [[redirigir-la-salida\|Salida]] a un archivo, vaciándolo o añadiendo |
| `2> f` | [[redirigir-los-errores\|Errores]] a un archivo |
| `> f 2>&1` | [[juntar-las-dos-salidas\|Las dos]], en ese orden |
| `< f` | [[redirigir-la-entrada\|Entrada]] desde un archivo |
| `a \| b` | [[tuberia]]: la salida de `a` es la entrada de `b` |

El [[el-shell-abre-los-archivos|shell abre los archivos antes]]: `sort f > f` lo deja vacío.

## Filtros

| [[filtro\|Filtro]] | Para qué |
|---|---|
| [[head-y-tail]] | Primeras y últimas líneas |
| [[wc]] | Contar |
| [[sort]] | Ordenar; `-n`, números |
| [[uniq]] | Quitar repetidas seguidas; `-c`, contarlas |
| [[cut]] | Columnas |
| [[tr]] | Cambiar caracteres |
| [[grep]] | Líneas que contienen algo |
| [[sed]] | Sustituir y quitar líneas |
| [[tee]] | Guardar y dejar pasar |

[[expresion-regular|Expresiones regulares]]: `^` principio, `$` final, `.` un carácter, `*` lo anterior repetido. [[regular-no-es-comodin|No son comodines]].

Contar repetidos: `sort | uniq -c | sort -rn` ([[contar-repetidos]]). [[xargs]] convierte texto en argumentos.
