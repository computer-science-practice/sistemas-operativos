---
title: 'Topic 10. Signals'
description: Summary of Operating Systems topic 10 for revision.
sidebar:
  label: '10. Signals'
  order: 10
---

- **Signal**: a notice with a number that arrives at any time.
- The process does the default, ignores it or handles it with a **handler**. `SIGKILL` and `SIGSTOP` cannot be avoided.
- `kill PID` asks it to end (`SIGTERM`); `kill -9`, by force and as a last resort.
- `$?` is 128 + the number of the signal that ended it.
- The handler is set with `sigaction` and only uses safe functions: best of all, noting it in a `volatile sig_atomic_t`.
- **Blocking** delays; **ignoring** loses. Identical signals are not counted.
- `SIGCHLD` says a child has ended: they are collected in a loop with `WNOHANG`.
