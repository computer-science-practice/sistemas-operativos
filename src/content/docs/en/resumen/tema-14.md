---
title: 'Topic 14. Input and output'
description: Summary of Operating Systems topic 14 for revision.
sidebar:
  label: '14. Input and output'
  order: 14
---

- **Controller**: the device's circuit. **Driver**: the piece of the kernel that uses it.
- **Block** devices (disk) and **character** devices (keyboard). On Linux they are files in `/dev`.
- **Polling**: asking non-stop. **Interrupts**: the device gives notice. **DMA**: it copies by itself and gives notice once.
- A **buffer** matches different speeds. `write` finishes before reaching the disk: `fsync` really waits.
- **Blocking**, **non-blocking** and **asynchronous** calls. `poll` waits for several.
- Spinning disk: seek + half a turn + transfer.
