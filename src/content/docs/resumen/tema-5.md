---
title: 'Tema 5. Guiones de shell'
description: Resumen del tema 5 de Sistemas Operativos para repasar.
sidebar:
  label: '5. Guiones de shell'
  order: 5
---

- **Guion**: órdenes en un archivo que empieza por `#!/bin/bash`. Sus argumentos son `$1`, `$2`…; cuántos hay, `$#`; todos, `"$@"`.
- **Variables**: `x=valor`, sin espacios. Se leen con `"$x"`, entre comillas dobles para que no se partan.
- `$(orden)` es lo que escribe una orden; `$((cuenta))`, una cuenta con enteros. `export` pasa una copia a los programas.
- **Estado de salida**: 0, bien; otro, mal. Está en `$?`. `&&` sigue si va bien y `||`, si falla.
- `if` mira el estado de una orden. `[ ]` compara: `=` textos, `-eq` números, `-f` archivos.
- `for` recorre una lista, `while` repite mientras vaya bien y `while read` lee línea a línea.
- Una **función** da su resultado escribiéndolo. `set -eu` para el guion en el primer fallo.
