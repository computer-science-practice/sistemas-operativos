---
title: 'Topic 7. Creating processes: fork, exec and wait'
description: Summary of Operating Systems topic 7 for revision.
sidebar:
  label: '7. Creating processes: fork, exec and wait'
  order: 7
---

- `fork()` creates a **child**, a copy of the parent. It returns 0 in the child, the child's PID in the parent and −1 if it fails.
- Each has **its own** memory. Linux copies it page by page, only on writing.
- You do not know who goes on first. With $n$ `fork` in a row there are $2^n$ processes.
- `wait` blocks the parent until **one** child ends. `WEXITSTATUS` gives its exit status.
- **Zombie**: ended and not waited for. **Orphan**: without a parent; process 1 adopts it.
- `exec` changes the process's program and, if it goes well, **does not return**.
- A shell does `fork`, `exec` in the child and `wait` in the parent.
