---
title: 'Topic 21. Mutexes, condition variables and classic problems'
description: Summary of Operating Systems topic 21 for revision.
sidebar:
  label: '21. Mutexes, condition variables and classic problems'
  order: 21
---

- **Mutex**: the one that closes it opens it. One for each piece of shared data.
- **Condition variable**: `wait` releases the mutex and sleeps in one go; on returning, it holds it again.
- Always: mutex, `while (not possible) wait`, change the data, signal, release.
- A condition does **not** remember signals; a semaphore does.
- `signal`, one; `broadcast`, all.
- **Producer and consumer**: `huecos` = N, `llenos` = 0 and `m` = 1. The counting one first.
- **Readers and writers**: several read or one writes. Beware of **starvation**.
- **Philosophers**: if they all take the same side, nobody eats. One going the other way round is enough.
