---
title: 'Topic 16. Directories, links and protection'
description: Summary of Operating Systems topic 16 for revision.
sidebar:
  label: '16. Directories, links and protection'
  order: 16
---

- **Inode**: the file's record, without the name. **Folder**: list of names with their inode.
- **Hard link** (`ln`): another name for the same inode. `rm` removes a name; the file is deleted on reaching 0.
- **Symbolic link** (`ln -s`): a file with a path. It may be broken. If relative, it counts from where the link is.
- `mv` on the same disk does not copy. `rename` changes in one go.
- Permission is checked on **opening**.
- **setuid**: runs as the owner. ***Sticky***: each one only deletes their own.
- ACL: the list goes with the file. Capabilities: they go with whoever uses them.
- **Least privilege**: only the permissions needed.
