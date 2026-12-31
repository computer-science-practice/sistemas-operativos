---
title: 'Topic 15. Using files from C'
description: Summary of Operating Systems topic 15 for revision.
sidebar:
  label: '15. Using files from C'
  order: 15
---

- `open` gives a **descriptor**: the lowest free number. With `O_CREAT` the permissions are needed.
- `read` gives the bytes read, 0 at the end and −1 if it fails. Read in a **loop** and write the `n` bytes read.
- `lseek` changes the **position**. `O_APPEND` always writes at the end, without overwriting others.
- Two `open`s, two positions; with `dup2` and `fork`, the same one.
- `dup2(fd, 1)` redirects output: it is done in the child, before `exec`.
- `printf` has a buffer and `write` does not: better not to mix them.
- `O_CREAT | O_EXCL` creates without overwriting.
