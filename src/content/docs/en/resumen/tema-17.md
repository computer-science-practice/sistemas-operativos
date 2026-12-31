---
title: 'Topic 17. How a file is stored on disk'
description: Summary of Operating Systems topic 17 for revision.
sidebar:
  label: '17. How a file is stored on disk'
  order: 17
---

- The disk is shared out in 4 KB **blocks**. The last one is hardly ever filled.
- A byte's block: divide the position by 4096.
- **In a row**: fast, but with gaps. **FAT**: a table says which is next.
- **Inode**: 12 direct, and one single, one double and one triple indirect. 1024 numbers fit in a block.
- ext4 stores **extents**: from where and how many blocks in a row.
- Superblock, bitmaps, inode table and data.
- `ls -l` gives the **size**; `du`, the **space** used.
- The **journal** notes the changes before making them.
- **Mounting** is hanging a disk from a folder.
