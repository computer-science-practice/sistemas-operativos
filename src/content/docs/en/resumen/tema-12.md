---
title: 'Topic 12. Paging'
description: Summary of Operating Systems topic 12 for revision.
sidebar:
  label: '12. Paging'
  order: 12
---

- **Page**: virtual piece. **Frame**: physical piece of the same size, normally 4 KiB.
- Each process's **page table** says which frame each page is in.
- Page = address / size; offset = remainder. Physical = frame × size + offset.
- With 4 KiB, the offset is the last three hexadecimal digits.
- The **TLB** keeps the latest translations: average time = t + m + misses · m.
- A **multi-level** table only keeps the pieces that are used.
- No external fragmentation, but some internal. Frames can be shared.
