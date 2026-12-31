---
title: 'Topic 19. Race conditions and mutual exclusion'
description: Summary of Operating Systems topic 19 for revision.
sidebar:
  label: '19. Race conditions and mutual exclusion'
  order: 19
---

- **Race condition**: the result depends on the order. Shared data, several at once and one writing.
- `x++` is three steps: read, add and write. An addition can be lost.
- The tests passing proves nothing: think about **all** the orders.
- **Critical region**: the code that uses the data. **Mutual exclusion**: only one inside.
- Exclusion, progress, bounded waiting and no assumptions about speed are asked for.
- An ordinary lock variable is no good. Strict turns give no progress. Peterson works for two, but not with ordinary variables.
- **Atomic** operation: in one go. Test-and-set: reads the old value and sets 1.
- **Spinlock**: for very short waits. Otherwise, better to **sleep**.
