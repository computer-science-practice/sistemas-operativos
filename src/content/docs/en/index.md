---
title: Operating Systems
description: Study material for understanding what an operating system does and using it from the terminal and from C (processes, threads, memory, files and synchronisation on Linux) for Computer Science degree students.
tableOfContents: false
---

You have the browser, the music and an editor open, and one computer for all of them. Someone decides whose turn it is on the processor, which memory
belongs to whom and in which disk blocks each file is. That is the operating system, and in this subject you learn what it does and how to ask for it.

It has six parts: **what** an operating system is and how you ask it for something; the **terminal**, from the first command to scripts; **processes**
and threads; **memory**; **files and devices**; and how several processes are **coordinated** without spoiling each other's work.

The system is Linux and the programs are in C. Commands are written and run on the page itself, in a terminal with made-up files. The same example
appears in several topics: Radio Marejada, a station that broadcasts over the Internet from a single computer.

You need to be able to program in C, with pointers and dynamic memory, as in
[Programming Fundamentals II](https://computer-science-practice.github.io/fundamentos-programacion-2/en/), and to know the processor,
interrupts and virtual memory from [Computer Organisation](https://computer-science-practice.github.io/estructura-computadores/en/). The
terminal is explained from scratch.

Depending on the university, this subject has other names, such as "Fundamentos de Sistemas Operativos" in Spanish, or is split into two subjects. The
content may also vary: compare it with the syllabus of your own course.

## What you will find

- **Lessons**: the full explanation of each topic, with worked examples, programs and drawings.
- **Concepts**: one card per definition, rule or method. Linked terms in the text open a small window
  with the definition, without leaving the page.
- **Summary**: each topic on one page, for revision.
- **[Exercises](ejercicios/)**: 60 or 100 per topic, easy, intermediate and hard, with hints and instant checking. You write commands
  that run on the page, say what a program shows and fill in tables. Each topic also has an exam.
- **[Quick practice](practica-rapida/)**: random exercises one at a time, for when you have a
  moment. You choose the topics and the level, and stop whenever you want.
- **[Final exam](examen-final/)**: ten intermediate and hard questions from the topics you
  choose, without knowing which topic each one comes from.
- **[Terminal](terminal/)**: to try the commands in the subject without installing anything.
- **[Commands and calls](ordenes/)**: a quick reference of the commands and C functions used.
- **[Projects](proyectos/)**: your own shell and a radio station with threads, in C, with tests and a solution.
- **[Resources](recursos/)**: open books, videos and free tools.
- **[References](referencias/)**: where the material comes from, with the subject's bibliography.


Each topic builds on the previous ones, so it is best to follow the order.

## The topics

### Getting to know the system

1. [What an operating system is and how it is organised](temario/tema-1/) · [summary](resumen/tema-1/) · [exercises](ejercicios/tema-1/) · [exam](ejercicios/tema-1/examen/)
2. [User mode, kernel mode and system calls](temario/tema-2/) · [summary](resumen/tema-2/) · [exercises](ejercicios/tema-2/) · [exam](ejercicios/tema-2/examen/)

### The terminal

3. [Commands, files and permissions](temario/tema-3/) · [summary](resumen/tema-3/) · [exercises](ejercicios/tema-3/) · [exam](ejercicios/tema-3/examen/)
4. [Redirections, pipes and filters](temario/tema-4/) · [summary](resumen/tema-4/) · [exercises](ejercicios/tema-4/) · [exam](ejercicios/tema-4/examen/)
5. [Shell scripts](temario/tema-5/) · [summary](resumen/tema-5/) · [exercises](ejercicios/tema-5/) · [exam](ejercicios/tema-5/examen/)

### Processes

6. [What a process is and its states](temario/tema-6/) · [summary](resumen/tema-6/) · [exercises](ejercicios/tema-6/) · [exam](ejercicios/tema-6/examen/)
7. [Creating processes: fork, exec and wait](temario/tema-7/) · [summary](resumen/tema-7/) · [exercises](ejercicios/tema-7/) · [exam](ejercicios/tema-7/examen/)
8. [Sharing the processor: scheduling](temario/tema-8/) · [summary](resumen/tema-8/) · [exercises](ejercicios/tema-8/) · [exam](ejercicios/tema-8/examen/)
9. [Threads](temario/tema-9/) · [summary](resumen/tema-9/) · [exercises](ejercicios/tema-9/) · [exam](ejercicios/tema-9/examen/)
10. [Signals](temario/tema-10/) · [summary](resumen/tema-10/) · [exercises](ejercicios/tema-10/) · [exam](ejercicios/tema-10/examen/)

### Memory

11. [The memory of a process](temario/tema-11/) · [summary](resumen/tema-11/) · [exercises](ejercicios/tema-11/) · [exam](ejercicios/tema-11/examen/)
12. [Paging](temario/tema-12/) · [summary](resumen/tema-12/) · [exercises](ejercicios/tema-12/) · [exam](ejercicios/tema-12/examen/)
13. [Virtual memory: page faults and replacement](temario/tema-13/) · [summary](resumen/tema-13/) · [exercises](ejercicios/tema-13/) · [exam](ejercicios/tema-13/examen/)

### Files and devices

14. [Input and output](temario/tema-14/) · [summary](resumen/tema-14/) · [exercises](ejercicios/tema-14/) · [exam](ejercicios/tema-14/examen/)
15. [Using files from C](temario/tema-15/) · [summary](resumen/tema-15/) · [exercises](ejercicios/tema-15/) · [exam](ejercicios/tema-15/examen/)
16. [Directories, links and protection](temario/tema-16/) · [summary](resumen/tema-16/) · [exercises](ejercicios/tema-16/) · [exam](ejercicios/tema-16/examen/)
17. [How a file is stored on disk](temario/tema-17/) · [summary](resumen/tema-17/) · [exercises](ejercicios/tema-17/) · [exam](ejercicios/tema-17/examen/)
18. [Pipes from C](temario/tema-18/) · [summary](resumen/tema-18/) · [exercises](ejercicios/tema-18/) · [exam](ejercicios/tema-18/examen/)

### Coordinating processes

19. [Race conditions and mutual exclusion](temario/tema-19/) · [summary](resumen/tema-19/) · [exercises](ejercicios/tema-19/) · [exam](ejercicios/tema-19/examen/)
20. [Semaphores](temario/tema-20/) · [summary](resumen/tema-20/) · [exercises](ejercicios/tema-20/) · [exam](ejercicios/tema-20/examen/)
21. [Mutexes, condition variables and classic problems](temario/tema-21/) · [summary](resumen/tema-21/) · [exercises](ejercicios/tema-21/) · [exam](ejercicios/tema-21/examen/)
22. [Deadlocks](temario/tema-22/) · [summary](resumen/tema-22/) · [exercises](ejercicios/tema-22/) · [exam](ejercicios/tema-22/examen/)
23. [Shared memory and messages](temario/tema-23/) · [summary](resumen/tema-23/) · [exercises](ejercicios/tema-23/) · [exam](ejercicios/tema-23/examen/)

