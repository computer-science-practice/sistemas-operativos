---
title: 'Topic 22. Deadlocks'
description: Summary of Operating Systems topic 22 for revision.
sidebar:
  label: '22. Deadlocks'
  order: 22
---

- **Deadlock**: several wait for each other in a circle and nobody moves on.
- Four conditions at once: mutual exclusion, hold and wait, no preemption and circular wait.
- With one copy of each resource: if there is a cycle, there is a deadlock. With several, the cycle is not enough.
- Prevent, avoid, detect or do nothing.
- Most used: asking for everything **always in the same order**.
- **Livelock**: they move, but get nowhere.
- **Safe** state: there is an order in which all finish. Unsafe is not the same as deadlock.
