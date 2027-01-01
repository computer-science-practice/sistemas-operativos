# Operating Systems

The Operating Systems course of **Computer Science Practice**, a project with study material for the
Computer Engineering degree. It explains what an operating system does and how to use it on Linux,
from the terminal and from C: processes, threads, memory, files and synchronisation. The content
follows the curricula of Spanish universities.

Website: https://computer-science-practice.github.io/sistemas-operativos/en/

## Content

| Section | What it includes |
|---|---|
| Lessons | A full explanation of each topic, with programs and figures. |
| Concepts | One card per concept. |
| Summary | A condensed version of each topic, for revision. |
| Exercises | 100 per topic (60 in three of them), at three levels, with hints and instant marking, and an exam per topic. In the terminal ones you write commands, which run on the page. |
| Quick practice | Random exercises one at a time, from the topics and levels you choose. |
| Final exam | Ten random questions from the topics you choose. |
| Terminal | A terminal with made-up files, to try commands without installing anything. |
| Commands and calls | A reference of the commands and C functions used. |
| Projects | A shell and a radio station with threads, in C, to write on your own computer, with tests and a solution. |
| Resources | Videos, open books and external tools. |
| References | Where the material comes from, with the subject's bibliography. |

Everything is available in Spanish and English. Spanish is the reference version.

## Syllabus

Twenty-three topics in six blocks:

**Getting to know the system**

1. [What an operating system is and how it is organised](https://computer-science-practice.github.io/sistemas-operativos/en/temario/tema-1/)
2. [User mode, kernel mode and system calls](https://computer-science-practice.github.io/sistemas-operativos/en/temario/tema-2/)

**The terminal**

3. [Commands, files and permissions](https://computer-science-practice.github.io/sistemas-operativos/en/temario/tema-3/)
4. [Redirections, pipes and filters](https://computer-science-practice.github.io/sistemas-operativos/en/temario/tema-4/)
5. [Shell scripts](https://computer-science-practice.github.io/sistemas-operativos/en/temario/tema-5/)

**Processes**

6. [What a process is and its states](https://computer-science-practice.github.io/sistemas-operativos/en/temario/tema-6/)
7. [Creating processes: fork, exec and wait](https://computer-science-practice.github.io/sistemas-operativos/en/temario/tema-7/)
8. [Sharing the processor: scheduling](https://computer-science-practice.github.io/sistemas-operativos/en/temario/tema-8/)
9. [Threads](https://computer-science-practice.github.io/sistemas-operativos/en/temario/tema-9/)
10. [Signals](https://computer-science-practice.github.io/sistemas-operativos/en/temario/tema-10/)

**Memory**

11. [The memory of a process](https://computer-science-practice.github.io/sistemas-operativos/en/temario/tema-11/)
12. [Paging](https://computer-science-practice.github.io/sistemas-operativos/en/temario/tema-12/)
13. [Virtual memory: page faults and replacement](https://computer-science-practice.github.io/sistemas-operativos/en/temario/tema-13/)

**Files and devices**

14. [Input and output](https://computer-science-practice.github.io/sistemas-operativos/en/temario/tema-14/)
15. [Using files from C](https://computer-science-practice.github.io/sistemas-operativos/en/temario/tema-15/)
16. [Directories, links and protection](https://computer-science-practice.github.io/sistemas-operativos/en/temario/tema-16/)
17. [How a file is stored on disk](https://computer-science-practice.github.io/sistemas-operativos/en/temario/tema-17/)
18. [Pipes from C](https://computer-science-practice.github.io/sistemas-operativos/en/temario/tema-18/)

**Coordinating processes**

19. [Race conditions and mutual exclusion](https://computer-science-practice.github.io/sistemas-operativos/en/temario/tema-19/)
20. [Semaphores](https://computer-science-practice.github.io/sistemas-operativos/en/temario/tema-20/)
21. [Mutexes, condition variables and classic problems](https://computer-science-practice.github.io/sistemas-operativos/en/temario/tema-21/)
22. [Deadlocks](https://computer-science-practice.github.io/sistemas-operativos/en/temario/tema-22/)
23. [Shared memory and messages](https://computer-science-practice.github.io/sistemas-operativos/en/temario/tema-23/)

## Structure

```
src/content/docs/        ← pages in Spanish
src/content/docs/en/     ← the same pages in English
src/content/conceptos/   ← concept cards (one YAML file each, in both languages)
src/content/ejercicios/  ← exercises (one YAML file each, in both languages)
astro.config.mjs         ← course configuration
```

The figures are drawn at build time, from the data written in the lessons and the exercises. The
shared configuration, header, footer and deployment come from the shared
[toolkit](https://github.com/computer-science-practice/toolkit) repository.

## Deployment

Changes go in through pull requests: `main` is protected and only what passes the tests, the build
and the site checks, which run automatically on every pull request, can be merged. Every merge into
`main` publishes the site to GitHub Pages automatically.

## Licence

- **Content** (everything in `src/content/`: lessons, concepts, summaries, exercises and
  exams): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.en)
  ([legal code](LICENSE-CONTENT)). You may share and adapt it with credit to Computer Science
  Practice, for non-commercial purposes and under the same licence.
- **Code** (everything else): [MIT licence](LICENSE).
