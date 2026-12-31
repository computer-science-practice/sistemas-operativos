---
title: 'Topic 5. Shell scripts'
description: Summary of Operating Systems topic 5 for revision.
sidebar:
  label: '5. Shell scripts'
  order: 5
---

- **Script**: commands in a file that starts with `#!/bin/bash`. Its arguments are `$1`, `$2`…; how many, `$#`; all of them, `"$@"`.
- **Variables**: `x=value`, no spaces. They are read with `"$x"`, in double quotes so that they are not split.
- `$(command)` is what a command writes; `$((sum))`, a sum with whole numbers. `export` passes a copy to programs.
- **Exit status**: 0, well; another, badly. It is in `$?`. `&&` goes on if it goes well and `||`, if it fails.
- `if` looks at a command's status. `[ ]` compares: `=` texts, `-eq` numbers, `-f` files.
- `for` goes through a list, `while` repeats while things go well and `while read` reads line by line.
- A **function** gives its result by writing it. `set -eu` stops the script at the first failure.
