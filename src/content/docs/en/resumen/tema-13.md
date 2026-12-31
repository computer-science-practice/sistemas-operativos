---
title: 'Topic 13. Virtual memory: page faults and replacement'
description: Summary of Operating Systems topic 13 for revision.
sidebar:
  label: '13. Virtual memory: page faults and replacement'
  order: 13
---

- **Virtual memory**: only what is used is in memory; the rest, on disk.
- **Page fault**: the page belongs to the process, but is not there. The kernel brings it in and the instruction is repeated.
- Minor, without the disk; **major**, with it. Average time = (1 − f) · m + f · d.
- **FIFO** throws out the one that came in first; **LRU**, the one unused for longest. In LRU, a hit also counts.
- **Belady**: with FIFO, more frames may give more faults.
- Throwing out a modified page costs twice as much.
- **Thrashing**: there is no room and the computer only moves pages.
