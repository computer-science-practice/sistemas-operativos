---
title: Sistemas Operativos
description: Material de refuerzo para entender qué hace un sistema operativo y usarlo desde la terminal y desde C (procesos, hilos, memoria, archivos y sincronización en Linux) para el Grado en Ingeniería Informática.
tableOfContents: false
---

Tienes abiertos el navegador, la música y un editor, y un solo ordenador para todos. Alguien decide a quién le toca el procesador, qué memoria es de
cada cual y en qué bloques del disco está cada archivo. Es el sistema operativo, y en esta asignatura se aprende qué hace y cómo pedírselo.

Tiene seis partes: **qué es** un sistema operativo y cómo se le pide algo; la **terminal**, desde la primera orden hasta los guiones; los **procesos**
y los hilos; la **memoria**; los **archivos y dispositivos**, y cómo se **coordinan** varios procesos sin estropearse el trabajo.

El sistema es Linux y los programas están en C. Las órdenes se escriben y se ejecutan en la propia página, en una terminal con archivos inventados. Un
mismo ejemplo aparece en varios temas: Radio Marejada, una emisora que emite por Internet desde un solo ordenador.

Hace falta saber programar en C, con punteros y memoria dinámica, como en
[Fundamentos de la Programación II](https://computer-science-practice.github.io/fundamentos-programacion-2/), y conocer el procesador, las
interrupciones y la memoria virtual de [Estructura de Computadores](https://computer-science-practice.github.io/estructura-computadores/). La
terminal se explica desde cero.

Según la universidad, esta materia tiene otros nombres, como "Fundamentos de Sistemas Operativos", o se reparte en dos asignaturas. El contenido
también puede variar: compáralo con la guía docente de la tuya.

## Qué vas a encontrar

- **Temario**: la explicación completa de cada tema, con ejemplos resueltos, programas y dibujos.
- **Conceptos**: una ficha por definición, regla o método. Los términos enlazados del texto abren
  una ventanita con la definición, sin salir de la página.
- **Resumen**: cada tema en una página, para repasar.
- **[Ejercicios](ejercicios/)**: 60 o 100 por tema, de nivel fácil, medio y difícil, con pistas y corrección al momento. Escribes órdenes
  que se ejecutan en la página, dices qué muestra un programa y rellenas tablas. Cada tema tiene además un examen.
- **[Práctica rápida](practica-rapida/)**: ejercicios al azar de uno en uno, para un rato suelto.
  Eliges los temas y el nivel, y lo dejas cuando quieras.
- **[Examen final](examen-final/)**: diez preguntas de nivel medio y difícil de los temas que
  elijas, sin saber de cuál es cada una.
- **[Terminal](terminal/)**: para probar las órdenes de la asignatura sin instalar nada.
- **[Órdenes y llamadas](ordenes/)**: consulta rápida de las órdenes y de las funciones de C que se usan.
- **[Proyectos](proyectos/)**: tu propia terminal y una emisora con hilos, en C, con pruebas y solución.
- **[Recursos](recursos/)**: libros abiertos, vídeos y herramientas gratuitas.
- **[Referencias](referencias/)**: de dónde sale el material, con la bibliografía de la asignatura.


Cada tema se apoya en los anteriores, así que lo mejor es seguir el orden.

## Los temas

### Conocer el sistema

1. [Qué es un sistema operativo y cómo se organiza](temario/tema-1/) · [resumen](resumen/tema-1/) · [ejercicios](ejercicios/tema-1/) · [examen](ejercicios/tema-1/examen/)
2. [Modo usuario, modo núcleo y llamadas al sistema](temario/tema-2/) · [resumen](resumen/tema-2/) · [ejercicios](ejercicios/tema-2/) · [examen](ejercicios/tema-2/examen/)

### La terminal

3. [Órdenes, archivos y permisos](temario/tema-3/) · [resumen](resumen/tema-3/) · [ejercicios](ejercicios/tema-3/) · [examen](ejercicios/tema-3/examen/)
4. [Redirecciones, tuberías y filtros](temario/tema-4/) · [resumen](resumen/tema-4/) · [ejercicios](ejercicios/tema-4/) · [examen](ejercicios/tema-4/examen/)
5. [Guiones de shell](temario/tema-5/) · [resumen](resumen/tema-5/) · [ejercicios](ejercicios/tema-5/) · [examen](ejercicios/tema-5/examen/)

### Procesos

6. [Qué es un proceso y sus estados](temario/tema-6/) · [resumen](resumen/tema-6/) · [ejercicios](ejercicios/tema-6/) · [examen](ejercicios/tema-6/examen/)
7. [Crear procesos: fork, exec y wait](temario/tema-7/) · [resumen](resumen/tema-7/) · [ejercicios](ejercicios/tema-7/) · [examen](ejercicios/tema-7/examen/)
8. [Repartir el procesador: la planificación](temario/tema-8/) · [resumen](resumen/tema-8/) · [ejercicios](ejercicios/tema-8/) · [examen](ejercicios/tema-8/examen/)
9. [Hilos](temario/tema-9/) · [resumen](resumen/tema-9/) · [ejercicios](ejercicios/tema-9/) · [examen](ejercicios/tema-9/examen/)
10. [Señales](temario/tema-10/) · [resumen](resumen/tema-10/) · [ejercicios](ejercicios/tema-10/) · [examen](ejercicios/tema-10/examen/)

### Memoria

11. [La memoria de un proceso](temario/tema-11/) · [resumen](resumen/tema-11/) · [ejercicios](ejercicios/tema-11/) · [examen](ejercicios/tema-11/examen/)
12. [Paginación](temario/tema-12/) · [resumen](resumen/tema-12/) · [ejercicios](ejercicios/tema-12/) · [examen](ejercicios/tema-12/examen/)
13. [Memoria virtual: fallos de página y reemplazo](temario/tema-13/) · [resumen](resumen/tema-13/) · [ejercicios](ejercicios/tema-13/) · [examen](ejercicios/tema-13/examen/)

### Archivos y dispositivos

14. [Entrada y salida](temario/tema-14/) · [resumen](resumen/tema-14/) · [ejercicios](ejercicios/tema-14/) · [examen](ejercicios/tema-14/examen/)
15. [Usar archivos desde C](temario/tema-15/) · [resumen](resumen/tema-15/) · [ejercicios](ejercicios/tema-15/) · [examen](ejercicios/tema-15/examen/)
16. [Directorios, enlaces y protección](temario/tema-16/) · [resumen](resumen/tema-16/) · [ejercicios](ejercicios/tema-16/) · [examen](ejercicios/tema-16/examen/)
17. [Cómo se guarda un archivo en el disco](temario/tema-17/) · [resumen](resumen/tema-17/) · [ejercicios](ejercicios/tema-17/) · [examen](ejercicios/tema-17/examen/)
18. [Tuberías desde C](temario/tema-18/) · [resumen](resumen/tema-18/) · [ejercicios](ejercicios/tema-18/) · [examen](ejercicios/tema-18/examen/)

### Coordinar procesos

19. [Condiciones de carrera y exclusión mutua](temario/tema-19/) · [resumen](resumen/tema-19/) · [ejercicios](ejercicios/tema-19/) · [examen](ejercicios/tema-19/examen/)
20. [Semáforos](temario/tema-20/) · [resumen](resumen/tema-20/) · [ejercicios](ejercicios/tema-20/) · [examen](ejercicios/tema-20/examen/)
21. [Mutex, variables de condición y problemas clásicos](temario/tema-21/) · [resumen](resumen/tema-21/) · [ejercicios](ejercicios/tema-21/) · [examen](ejercicios/tema-21/examen/)
22. [Interbloqueos](temario/tema-22/) · [resumen](resumen/tema-22/) · [ejercicios](ejercicios/tema-22/) · [examen](ejercicios/tema-22/examen/)
23. [Memoria compartida y mensajes](temario/tema-23/) · [resumen](resumen/tema-23/) · [ejercicios](ejercicios/tema-23/) · [examen](ejercicios/tema-23/examen/)

