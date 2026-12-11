# node lab07_busqueda_memoria.js
# Secuencial | comparaciones: 999999 | 3.960 ms
# Binaria    | comparaciones: 19 | 0.099 ms


# node lab07_indice.js
# Catalogo escrito: 200000 registros de 64 bytes.
# Anclas en el indice disperso: 2000 (1 de cada 100).


# node lab07_consulta_indexada.js
# id 1 -> 0000000001|ruta_0                        |      0.50
# id 54321 -> 0000054321|ruta_320                      |    170.50
# id 123456 -> 0000123456|ruta_455                      |    905.50
# id 199999 -> 0000199999|ruta_498                      |    498.50
# 4 consultas en 3.931 ms, con 1 lectura de disco cada una.