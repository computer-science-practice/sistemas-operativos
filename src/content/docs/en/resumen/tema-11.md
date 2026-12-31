---
title: 'Topic 11. The memory of a process'
description: Summary of Operating Systems topic 11 for revision.
sidebar:
  label: '11. The memory of a process'
  order: 11
---

- A program uses **virtual** addresses; the **MMU** turns them into **physical** ones.
- Areas: code, data, *bss* (set to 0), **heap** (`malloc`), libraries and **stack** (locals).
- `malloc` shares out chunks the library requests from the kernel with `brk` or `mmap`.
- Mistakes: **leak**, use after `free`, double `free`, going past the array, stack overflow.
- `Segmentation fault`: an address outside the areas or writing where it is not allowed.
- Contiguous chunk: physical = virtual + **base**, if it is less than the **limit**.
- First, best and worst fit. **External** fragmentation (scattered holes) and **internal** (what is left over inside).
