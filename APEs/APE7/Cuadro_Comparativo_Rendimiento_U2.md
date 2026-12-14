# Cuadro Comparativo de Rendimiento U2 (APE 07)

Node.js 22, Linux, 2 núcleos. Las imágenes se generaron con la salida real; no son capturas de pantalla. Los tiempos cambian en cada equipo.

## 1. Búsqueda en memoria (1 000 000 de registros, clave 999999)

| Método | Comparaciones | Tiempo (ms) | Lecturas a disco |
|---|---|---|---|
| Secuencial O(n) | 999 999 | 5,713 | 0 |
| Binaria O(log n) | 19 | 0,138 | 0 |

![Tarea 1](img/tarea1.png)

## 2. Catálogo e índice disperso (200 000 registros de 64 bytes)

| Archivo | Tamaño (bytes) | Proporción |
|---|---|---|
| catalogo.dat | 12 800 000 | 100 % |
| catalogo.dat.idx (2000 anclas) | 77 148 | 0,60 % |

![Tarea 2](img/tarea2.png)

## 3. Consulta en disco (200 000 registros)

| id | Secuencial: comparaciones y lecturas | Secuencial (ms) | Indexada: comparaciones | Indexada: lecturas |
|---|---|---|---|---|
| 1 | 1 | 0,022 | 11 | 1 |
| 54321 | 54 321 | 27,044 | 11 | 1 |
| 123456 | 123 456 | 46,282 | 11 | 1 |
| 199999 | 199 999 | 71,648 | 11 | 1 |

Las 4 consultas indexadas tardaron 2,782 ms en total, incluida la impresión en consola. Las cifras secuenciales y las comparaciones del índice se midieron con un script auxiliar.

![Tarea 3](img/tarea3.png)

## 4. Preguntas de control

**Causa material.** En RAM se accede a direcciones de memoria en nanosegundos; leer el dispositivo exige llamadas al sistema y transferir bloques, que en un SSD tarda microsegundos y en un disco mecánico milisegundos por el movimiento físico. Por eso un acceso a disco pesa más que muchas comparaciones en memoria. El sistema operativo puede guardar el archivo en caché, así que no toda lectura llega al dispositivo.

**Causa formal.** Con un orden total, si la clave del medio es menor que la buscada, todo lo anterior también lo es y se puede descartar. Si el orden se rompe, esa conclusión deja de ser válida y el algoritmo puede responder que un registro no existe cuando sí está.

**Causa eficiente.** El ahorro lo producen los dos juntos: ordenar lo hace posible y la búsqueda binaria lo aprovecha. Con un millón de registros desordenados, ordenar tomó 372 ms y unos 18,6 millones de comparaciones. Por comparaciones se amortiza en unas 37 consultas; por tiempo, en unas 290, con un promedio secuencial de 1,27 ms por consulta.

**Causa final.** Su fin es caber en memoria y llevar la consulta a un solo acceso. Lo que no guarda se puede calcular: como los registros miden lo mismo y los id son consecutivos, la posición sale de una operación aritmética. Con id no consecutivos habría que leer el bloque de 100 registros y buscar dentro.

**Esencia y existencia.** Como conjunto de datos son el mismo catálogo. Como estructura de búsqueda no: el orden es parte de lo que la define, porque sin él la búsqueda binaria no es correcta. Es accidental para el contenido y esencial para el índice.
