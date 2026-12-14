# Resultados APE 006

## Ejecución

    node --expose-gc BenchmarkEstadistico.js

N = 100 000, m = 250, k = 30. Node.js 22, Linux, 2 núcleos, 7 GB de RAM. La imagen de consola se generó con la salida real; no es una captura de pantalla.

![Consola](img/consola.png)

| Estrategia | Media (ms) | s (ms) | CV (%) | IC 95 % (ms) |
|---|---|---|---|---|
| Pila Transaccional LIFO | 136,56 | 85,59 | 62,68 | [104,60; 168,52] |
| Re-ordenamiento completo | 4,37 | 1,19 | 27,13 | [3,93; 4,82] |

Tasa de ahorro: −3021,49 %. Variación neta del heap: 0,844 MB.

![Gráfica](img/grafica.png)

La pila resultó más lenta: cada desplazamiento apila 2 deltas, así que una mutación puede generar miles. Además, el reordenamiento del benchmark parte de un arreglo casi ordenado y no restaura los valores base.

## Cambio en el código de la guía

En `GestorOrdenamientoTransaccional.js`, el código original restauraba los `watts` en el registro equivocado y no reordenaba cuando un consumo subía. Ahora cada delta guarda el registro completo y la reubicación va en ambos sentidos. Los otros dos archivos siguen la guía.

## Preguntas de control

**1. ¿Qué se almacena y por qué importa el orden LIFO?**
La posición, el estado anterior, el nuevo y el lote. Los cambios dependen unos de otros, por lo que deben deshacerse en orden inverso; de otro modo se restauran estados que no corresponden.

**2. ¿Por qué el puntero `siguiente` permite O(1) y ordenar cuesta O(N log N)?**
`pop()` solo mueve el tope al nodo de abajo. Cada delta cuesta O(1), pero deshacer el lote cuesta O(d), con d = deltas apilados. Ordenar desde cero revisa todo el conjunto aunque hayan cambiado pocos registros. Con un d muy grande, la ventaja de la pila se pierde.

**3. ¿Qué indica un CV alto y por qué usar IC 95 %?**
Indica tiempos inestables, que pueden venir de pausas del recolector de basura o de la compilación JIT (no se midieron por separado). En esta ejecución el CV más alto fue el de la pila, no el del reordenamiento. El IC 95 % da un rango para la media; una sola medición puede ser un valor atípico.

**4. ¿Desde qué m conviene reordenar todo?**
Con m = 250 ya conviene reordenar. En una prueba aparte, restaurando y ordenando desde cero, el cruce estuvo entre m = 5 y m = 10 para N = 100 000. En memoria, millones de deltas ocupan mucho más que una copia del arreglo. El consumo de energía no se midió.

## Conclusiones

- La pila con nodos enlazados hace `push` y `pop` en O(1).
- El gestor revierte lotes completos sin reordenar la colección.
- Registrar cada desplazamiento no resulta de bajo costo con N grande: en la prueba fue más lento que reordenar.
