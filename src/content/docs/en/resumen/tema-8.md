---
title: 'Topic 8. Sharing the processor: scheduling'
description: Summary of Operating Systems topic 8 for revision.
sidebar:
  label: '8. Sharing the processor: scheduling'
  order: 8
---

- The **scheduler** picks who goes on. **With preemption** it can take the processor away; without it, it cannot.
- **Turnaround**: end − arrival. **Waiting**: time in ready. **Response**: first run − arrival.
- **First come, first served**: simple; short ones wait behind long ones (convoy effect).
- **Shortest job first**: the lowest average waiting if they arrive at once; you need to know how long they last, and there may be starvation.
- **Round robin**: good response. With a huge quantum it is first come, first served; with a tiny one, it is all switches.
- On coming back from a wait, a process goes to the end of the ready queue.
- On Linux, *nice* goes from −20 (more processor) to 19 (less).
