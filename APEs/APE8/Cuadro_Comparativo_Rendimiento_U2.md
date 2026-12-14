# Cuadro Comparativo de Rendimiento U2 (APE 08)

Node.js 22, Linux, 2 núcleos. Las imágenes se generaron con la salida real; no son capturas de pantalla. Los tiempos y la energía cambian en cada ejecución.

## 1. Planificador lineal (20 000 tareas)

Despacho completo: 405,90 ms y 200 010 000 comparaciones.

![Tarea 1](img/tarea1.png)

## 2. Lineal frente a Min-Heap

| n | Lineal (ms) | Heap (ms) | Comparaciones lineal | Comparaciones Heap | Energía despachada (Wh) |
|---|---|---|---|---|---|
| 1 000 | 2,06 | 3,09 | 500 500 | 17 236 | 50 967,67 |
| 5 000 | 26,34 | 3,18 | 12 502 500 | 109 744 | 249 549,48 |
| 20 000 | 517,89 | 7,99 | 200 010 000 | 518 820 | 1 002 041,26 |

![Tarea 3](img/tarea3.png)

Con 20 000 tareas el Heap usa unas 385 veces menos comparaciones y es unas 65 veces más rápido. Con 1 000, el lineal fue algo más rápido en tiempo, aunque hizo más comparaciones; es una sola medición y en tiempos tan cortos influye el arranque del motor.

La propiedad de orden se comprobó tras cada inserción y extracción en 99 014 operaciones aleatorias.

## 3. Preguntas de control

**Causa material.** Con un arreglo se ahorra la memoria de los punteros, los datos quedan contiguos y el padre o los hijos se calculan al instante. Se pierde flexibilidad: el árbol debe ser completo, no se pueden mover subárboles enteros cambiando un puntero y el arreglo a veces debe redimensionarse.

**Causa formal.** Como no se exige orden entre hermanos, un elemento nuevo solo se compara con sus antepasados. Ese camino mide como máximo log2(n), así que insertar cuesta O(log n) y no hay que reacomodar el resto.

**Causa eficiente.** Al quitar la raíz, sus dos subárboles siguen siendo Heaps. El único elemento fuera de lugar es el que subió a la raíz. Al bajarlo intercambiándolo con el hijo menor, los demás nodos no cambian de relación, por eso basta un camino.

**Causa final.** Su fin es entregar siempre la tarea de menor consumo, no el orden completo. Calcular solo lo que se pregunta evita comparaciones y, con ellas, tiempo de CPU y energía.

**Esencia y existencia.** Como disposición en memoria no son iguales. Como cola de prioridad sí son el mismo Heap, porque garantizan la propiedad de orden y entregan la misma secuencia de consumos. La esencia está en el comportamiento; el arreglo concreto es accidental. Entre tareas con igual consumo, el orden de salida puede variar.

## 4. Congelamiento de código

En el repositorio grupal:

    git add .
    git commit -m "APE08: planificador por Min-Heap"
    git tag -a v2.0-codefreeze-u2 -m "Congelamiento de código Unidad 02"
    git push origin HEAD
    git push origin --tags

Se añadió `git push origin HEAD`: `--tags` sube las etiquetas, pero no actualiza la rama.
