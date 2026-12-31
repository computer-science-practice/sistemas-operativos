---
title: 'Topic 4. Redirections, pipes and filters'
description: Summary of Operating Systems topic 4 for revision.
sidebar:
  label: '4. Redirections, pipes and filters'
  order: 4
---

## Channels

0, input; 1, output; 2, errors ([[entradas-y-salidas-estandar]]).

| You type | What it does |
|---|---|
| `> f`, `>> f` | [[redirigir-la-salida\|Output]] to a file, emptying it or appending |
| `2> f` | [[redirigir-los-errores\|Errors]] to a file |
| `> f 2>&1` | [[juntar-las-dos-salidas\|Both]], in that order |
| `< f` | [[redirigir-la-entrada\|Input]] from a file |
| `a \| b` | [[tuberia]]: the output of `a` is the input of `b` |

The [[el-shell-abre-los-archivos|shell opens files first]]: `sort f > f` leaves it empty.

## Filters

| [[filtro\|Filter]] | What for |
|---|---|
| [[head-y-tail]] | First and last lines |
| [[wc]] | Counting |
| [[sort]] | Sorting; `-n`, numbers |
| [[uniq]] | Removing adjacent repeats; `-c`, counting them |
| [[cut]] | Columns |
| [[tr]] | Changing characters |
| [[grep]] | Lines containing something |
| [[sed]] | Substituting and removing lines |
| [[tee]] | Saving and letting through |

[[expresion-regular|Regular expressions]]: `^` start, `$` end, `.` one character, `*` the previous thing repeated. [[regular-no-es-comodin|They are not wildcards]].

Counting repeats: `sort | uniq -c | sort -rn` ([[contar-repetidos]]). [[xargs]] turns text into arguments.
