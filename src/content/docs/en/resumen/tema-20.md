---
title: 'Topic 20. Semaphores'
description: Summary of Operating Systems topic 20 for revision.
sidebar:
  label: '20. Semaphores'
  order: 20
---

- **Semaphore**: counter that does not go below 0. `sem_wait` subtracts or waits; `sem_post` adds and wakes one.
- Mutual exclusion: starts at **1**. n copies: at **n**. Order: at **0**.
- A signal given too early is not lost.
- Rendezvous: first signal and then wait.
- Alternating: each waits on its own and signals the other's.
- Barrier: the last to arrive opens for everyone.
- Never fall asleep on another semaphore inside the critical region.
- It is not known whom `sem_post` wakes.
