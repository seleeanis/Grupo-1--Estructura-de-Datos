const { PilaTransaccional } = require('./PilaTransaccional');

class GestorOrdenamientoTransaccional {
  constructor(datosIniciales) {
    // Copia ordenada inicial de N registros
    this.registros = [...datosIniciales].sort((a, b) => a.watts - b.watts);
    this.pilaUndo = new PilaTransaccional();
  }

  /**
   * Inserta o actualiza un registro manteniendo el orden mediante desplazamiento
   * incremental y registrando cada movimiento en la Pila Transaccional.
   * Cada delta guarda el registro completo (id y watts), sin modificar el original.
   */
  actualizarConRegistroDelta(indiceObjetivo, nuevoWatts, loteId) {
    const previo = this.registros[indiceObjetivo];
    const nuevo = { id: previo.id, watts: nuevoWatts };
    this.pilaUndo.push(indiceObjetivo, previo, nuevo, loteId);
    this.registros[indiceObjetivo] = nuevo;

    // Reubicación local (Insertion step): hacia abajo o hacia arriba
    let i = indiceObjetivo;
    while (i > 0 && this.registros[i - 1].watts > this.registros[i].watts) {
      this.intercambiar(i, i - 1, loteId);
      i--;
    }
    while (i < this.registros.length - 1 && this.registros[i + 1].watts < this.registros[i].watts) {
      this.intercambiar(i, i + 1, loteId);
      i++;
    }
  }

  intercambiar(i, j, loteId) {
    const a = this.registros[i];
    const b = this.registros[j];
    this.pilaUndo.push(i, a, b, loteId);
    this.pilaUndo.push(j, b, a, loteId);
    this.registros[i] = b;
    this.registros[j] = a;
  }

  /**
   * Estrategia A: Backtracking/Undo por lote sin re-ordenamiento global.
   */
  deshacerLoteTransaccional(loteId) {
    let operacionesRevertidas = 0;
    while (!this.pilaUndo.estaVacia() && this.pilaUndo.peek().loteId === loteId) {
      const delta = this.pilaUndo.pop();
      this.registros[delta.indice] = delta.estadoAnterior;
      operacionesRevertidas++;
    }
    return operacionesRevertidas;
  }

  /**
   * Estrategia B: Re-procesamiento completo mediante ordenamiento O(N log N).
   */
  reprocesarOrdenamientoCompleto() {
    this.registros.sort((a, b) => a.watts - b.watts);
  }
}

module.exports = GestorOrdenamientoTransaccional;
