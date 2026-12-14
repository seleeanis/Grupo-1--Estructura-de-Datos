/**
 * Unidad atómica de cambio (Delta) dentro de la Pila Transaccional.
 * Guarda solo la variación de estado para evitar clonaciones O(N).
 */
class NodoDelta {
  constructor(indice, estadoAnterior, estadoNuevo, loteId) {
    this.indice = indice;                 // Posición afectada en la estructura ordenada
    this.estadoAnterior = estadoAnterior; // Valor previo para restauración O(1)
    this.estadoNuevo = estadoNuevo;       // Valor aplicado en la transacción
    this.loteId = loteId;                 // Identificador de transacción
    this.siguiente = null;                // Puntero al nodo inferior en la pila
  }
}

/** Pila LIFO con nodos enlazados (sin arreglos auxiliares). */
class PilaTransaccional {
  constructor() {
    this.tope = null;
    this.tamano = 0;
  }

  /** Apila un delta. Tiempo O(1), espacio O(1). */
  push(indice, estadoAnterior, estadoNuevo, loteId) {
    const nuevoNodo = new NodoDelta(indice, estadoAnterior, estadoNuevo, loteId);
    nuevoNodo.siguiente = this.tope;
    this.tope = nuevoNodo;
    this.tamano++;
  }

  /** Extrae el último delta registrado. Tiempo O(1). */
  pop() {
    if (this.estaVacia()) return null;
    const nodoExtraido = this.tope;
    this.tope = this.tope.siguiente;
    nodoExtraido.siguiente = null; // Libera la referencia para el Garbage Collector
    this.tamano--;
    return nodoExtraido;
  }

  peek() {
    return this.tope;
  }

  estaVacia() {
    return this.tamano === 0;
  }
}

module.exports = { NodoDelta, PilaTransaccional };
