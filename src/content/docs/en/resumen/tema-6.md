---
title: 'Topic 6. What a process is and its states'
description: Summary of Operating Systems topic 6 for revision.
sidebar:
  label: '6. What a process is and its states'
  order: 6
---

- **Process**: a running program, with its memory, its registers and its open files. Its **PID** identifies it; its parent's is the PPID.
- The kernel keeps a **control block** (PCB) for each one.
- **States**: new, ready (it lacks the processor), running, blocked (it lacks some data) and finished.
- From blocked it goes to **ready**; from ready it does not go to blocked.
- **Context switch**: saving one's registers and loading another's. $c / (q + c)$ of the time is lost.
- Concurrent: they make progress over the same period. Parallel: at the same instant.
- `ps` shows them, `/proc` has the data and `&` puts a command in the background.
