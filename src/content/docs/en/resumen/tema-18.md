---
title: 'Topic 18. Pipes from C'
description: Summary of Operating Systems topic 18 for revision.
sidebar:
  label: '18. Pipes from C'
  order: 18
---

- `pipe(t)`: read from `t[0]` and write to `t[1]`. It is created **before** `fork`.
- Each process closes the end it does not use.
- `read` waits if it is empty. It gives **0** when nobody can write.
- `write` waits if it is full (64 KB). If nobody can read, `SIGPIPE` arrives.
- They are bytes in a row, not messages. Up to 4096 bytes do not mix.
- `a | b`: `pipe`, two `fork`s, `dup2` in each child, 6 `close`s and `exec`.
- $n$ commands: $n$ processes and $n - 1$ pipes.
- `mkfifo`: named pipe, for unrelated processes.
