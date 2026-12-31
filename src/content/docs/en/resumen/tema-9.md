---
title: 'Topic 9. Threads'
description: Summary of Operating Systems topic 9 for revision.
sidebar:
  label: '9. Threads'
  order: 9
---

- **Thread**: a path of execution inside a process. They share code, global variables, `malloc` and files; each has its stack and registers.
- They are cheaper than processes, but if one fails everything ends.
- `pthread_create` starts one and `pthread_join` waits for it. If `main` returns, they all end.
- Each thread, **its own** data: not the address of the loop's `i`.
- **Amdahl's law**: 1 / ((1 − p) + p / n).
- To compute, as many threads as processors; to wait, more.
