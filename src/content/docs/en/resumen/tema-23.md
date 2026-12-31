---
title: 'Topic 23. Shared memory and messages'
description: Summary of Operating Systems topic 23 for revision.
sidebar:
  label: '23. Shared memory and messages'
  order: 23
---

- Processes do not share memory: they communicate with **shared memory** or with **messages**.
- `mmap` with `MAP_SHARED | MAP_ANONYMOUS`, before `fork`: both see the same piece.
- `MAP_PRIVATE`: what is written stays in a copy of its own.
- `mmap` of a file: it is used like an array.
- With no family in between: `shm_open`, `ftruncate`, `mmap` and, at the end, `shm_unlink`.
- Shared memory needs semaphores; `sem_init(…, 1, …)` is between processes.
- A **queue** keeps whole messages, with a priority; the receiver waits if it is empty.
- A lot of data: shared memory. Small notices: messages.
