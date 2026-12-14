const { performance } = require('perf_hooks');
const { MinHeapEnergetico } = require('./lab08_min_heap');

function generarTareas(cantidad) {
  const tareas = [];
  for (let i = 0; i < cantidad; i++) {
    tareas.push({
      id: `T-${i}`,
      consumoWh: Math.round(Math.random() * 10000) / 100
    });
  }
  return tareas;
}

// Planificador lineal, para contrastarlo con el Heap sobre el mismo lote. O(n)
function extraerMenorConsumoLineal(tareas) {
  let indiceMin = 0;
  for (let i = 1; i < tareas.length; i++) {
    if (tareas[i].consumoWh < tareas[indiceMin].consumoWh) indiceMin = i;
  }
  return tareas.splice(indiceMin, 1)[0];
}

for (const n of [1000, 5000, 20000]) {
  const lote = generarTareas(n);
  const heap = new MinHeapEnergetico();

  const t0 = performance.now();
  for (const tarea of lote) {
    heap.insertar(tarea);
  }

  let energiaDespachada = 0;
  while (heap.tamano > 0) {
    energiaDespachada += heap.extraerMinimo().consumoWh;
  }
  const t1 = performance.now();

  console.log(`n=${n} | Heap: ${(t1 - t0).toFixed(2)} ms | comparaciones: ${heap.comparaciones}`);
  console.log(`n=${n} | Energia total despachada: ${energiaDespachada.toFixed(2)} Wh`);

  const pendientes = [...lote];
  let comparaciones = 0;
  const t2 = performance.now();
  while (pendientes.length > 0) {
    comparaciones += pendientes.length;
    extraerMenorConsumoLineal(pendientes);
  }
  const t3 = performance.now();
  console.log(`n=${n} | Lineal: ${(t3 - t2).toFixed(2)} ms | comparaciones: ${comparaciones}`);
}
