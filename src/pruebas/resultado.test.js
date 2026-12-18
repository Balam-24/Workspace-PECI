import { describe, expect, it } from "vitest";
import { combinarResultado } from "../lib/resultado";

describe("combinarResultado", () => {
  it("registra la primera partida", () => {
    expect(combinarResultado(undefined, { puntos: 60, porcentaje: 50 })).toEqual({
      veces: 1,
      mejorPuntos: 60,
      mejorPorcentaje: 50,
    });
  });

  it("se queda con el mejor resultado y suma una vez", () => {
    const previo = { veces: 2, mejorPuntos: 120, mejorPorcentaje: 100 };
    expect(combinarResultado(previo, { puntos: 10, porcentaje: 8 })).toEqual({
      veces: 3,
      mejorPuntos: 120,
      mejorPorcentaje: 100,
    });
    expect(combinarResultado({ veces: 1, mejorPuntos: 10, mejorPorcentaje: 8 }, { puntos: 90, porcentaje: 75 }))
      .toMatchObject({ mejorPuntos: 90, mejorPorcentaje: 75 });
  });

  it("acepta juegos que no miden puntos o porcentaje", () => {
    // El memorama no tiene puntos; Construye tu Milpa no tiene porcentaje.
    expect(combinarResultado({}, { puntos: null, porcentaje: 71 })).toEqual({
      veces: 1,
      mejorPuntos: null,
      mejorPorcentaje: 71,
    });
    expect(combinarResultado({ veces: 1, mejorPuntos: 80, mejorPorcentaje: null }, { puntos: 80 }))
      .toEqual({ veces: 2, mejorPuntos: 80, mejorPorcentaje: null });
  });

  it("un cero cuenta como resultado y no como vacío", () => {
    expect(combinarResultado({}, { puntos: 0, porcentaje: 0 })).toMatchObject({ mejorPuntos: 0, mejorPorcentaje: 0 });
    expect(combinarResultado({ veces: 1, mejorPuntos: 0, mejorPorcentaje: 0 }, { puntos: null, porcentaje: null }))
      .toMatchObject({ mejorPuntos: 0, mejorPorcentaje: 0 });
  });
});
