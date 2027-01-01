# Sistemas Operativos

Asignatura de Sistemas Operativos de **Computer Science Practice**, un proyecto con material de
refuerzo para el Grado en Ingeniería Informática. Explica qué hace un sistema operativo y cómo
usarlo en Linux, desde la terminal y desde C: procesos, hilos, memoria, archivos y sincronización.
El contenido sigue los planes de estudio de las universidades españolas.

Web: https://computer-science-practice.github.io/sistemas-operativos/

## Contenido

| Sección | Qué incluye |
|---|---|
| Temario | Explicación completa de cada tema, con programas y figuras. |
| Conceptos | Una ficha por concepto. |
| Resumen | Versión condensada de cada tema, para repasar. |
| Ejercicios | 100 por tema (60 en tres de ellos), de tres niveles, con pistas y corrección al momento, y un examen por tema. En los de la terminal se escriben órdenes, que se ejecutan en la página. |
| Práctica rápida | Ejercicios al azar de uno en uno, de los temas y niveles que elijas. |
| Examen final | Diez preguntas al azar de los temas que elijas. |
| Terminal | Una terminal con archivos inventados, para probar órdenes sin instalar nada. |
| Órdenes y llamadas | Consulta de las órdenes y de las funciones de C que se usan. |
| Proyectos | Una terminal y una emisora con hilos, en C, para hacer en tu ordenador, con pruebas y solución. |
| Recursos | Vídeos, libros abiertos y herramientas externas. |
| Referencias | De dónde sale el material, con la bibliografía de la asignatura. |

Todo está en español y en inglés. El español es la versión de referencia.

## Temario

Veintitrés temas en seis bloques:

**Conocer el sistema**

1. [Qué es un sistema operativo y cómo se organiza](https://computer-science-practice.github.io/sistemas-operativos/temario/tema-1/)
2. [Modo usuario, modo núcleo y llamadas al sistema](https://computer-science-practice.github.io/sistemas-operativos/temario/tema-2/)

**La terminal**

3. [Órdenes, archivos y permisos](https://computer-science-practice.github.io/sistemas-operativos/temario/tema-3/)
4. [Redirecciones, tuberías y filtros](https://computer-science-practice.github.io/sistemas-operativos/temario/tema-4/)
5. [Guiones de shell](https://computer-science-practice.github.io/sistemas-operativos/temario/tema-5/)

**Procesos**

6. [Qué es un proceso y sus estados](https://computer-science-practice.github.io/sistemas-operativos/temario/tema-6/)
7. [Crear procesos: fork, exec y wait](https://computer-science-practice.github.io/sistemas-operativos/temario/tema-7/)
8. [Repartir el procesador: la planificación](https://computer-science-practice.github.io/sistemas-operativos/temario/tema-8/)
9. [Hilos](https://computer-science-practice.github.io/sistemas-operativos/temario/tema-9/)
10. [Señales](https://computer-science-practice.github.io/sistemas-operativos/temario/tema-10/)

**Memoria**

11. [La memoria de un proceso](https://computer-science-practice.github.io/sistemas-operativos/temario/tema-11/)
12. [Paginación](https://computer-science-practice.github.io/sistemas-operativos/temario/tema-12/)
13. [Memoria virtual: fallos de página y reemplazo](https://computer-science-practice.github.io/sistemas-operativos/temario/tema-13/)

**Archivos y dispositivos**

14. [Entrada y salida](https://computer-science-practice.github.io/sistemas-operativos/temario/tema-14/)
15. [Usar archivos desde C](https://computer-science-practice.github.io/sistemas-operativos/temario/tema-15/)
16. [Directorios, enlaces y protección](https://computer-science-practice.github.io/sistemas-operativos/temario/tema-16/)
17. [Cómo se guarda un archivo en el disco](https://computer-science-practice.github.io/sistemas-operativos/temario/tema-17/)
18. [Tuberías desde C](https://computer-science-practice.github.io/sistemas-operativos/temario/tema-18/)

**Coordinar procesos**

19. [Condiciones de carrera y exclusión mutua](https://computer-science-practice.github.io/sistemas-operativos/temario/tema-19/)
20. [Semáforos](https://computer-science-practice.github.io/sistemas-operativos/temario/tema-20/)
21. [Mutex, variables de condición y problemas clásicos](https://computer-science-practice.github.io/sistemas-operativos/temario/tema-21/)
22. [Interbloqueos](https://computer-science-practice.github.io/sistemas-operativos/temario/tema-22/)
23. [Memoria compartida y mensajes](https://computer-science-practice.github.io/sistemas-operativos/temario/tema-23/)

## Estructura

```
src/content/docs/        ← páginas en español
src/content/docs/en/     ← las mismas páginas en inglés
src/content/conceptos/   ← fichas de concepto (una por archivo YAML, en los dos idiomas)
src/content/ejercicios/  ← ejercicios (uno por archivo YAML, en los dos idiomas)
astro.config.mjs         ← configuración de la asignatura
```

Las figuras se dibujan al compilar, a partir de los datos escritos en el temario y en los
ejercicios. La configuración común, el encabezado, el pie y el despliegue vienen del repositorio
compartido [toolkit](https://github.com/computer-science-practice/toolkit).

## Despliegue

Los cambios entran por pull request: `main` está protegida y solo se une lo que pasa las pruebas,
la compilación y las comprobaciones de la web, que se lanzan solas en cada pull request. Cada unión a
`main` publica la web en GitHub Pages automáticamente.

## Licencia

- **Contenido** (todo lo que hay en `src/content/`: temario, conceptos, resúmenes, ejercicios y
  exámenes): [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es)
  ([texto legal](LICENSE-CONTENT)). Puedes compartirlo y adaptarlo citando a Computer Science
  Practice, sin fines comerciales y con la misma licencia.
- **Código** (el resto): [licencia MIT](LICENSE).
