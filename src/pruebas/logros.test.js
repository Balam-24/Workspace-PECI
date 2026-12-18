import { describe, expect, it } from "vitest";
import { logros } from "../data/logros";
import { juegos } from "../data/juegos";

const ganados = (progreso) => logros.filter((l) => l.cumple(progreso)).map((l) => l.id);
const jugado = (porcentaje = null) => ({ veces: 1, mejorPuntos: 10, mejorPorcentaje: porcentaje });

describe("logros", () => {
  it("un niño que no ha jugado no tiene logros", () => {
    expect(ganados({})).toEqual([]);
  });

  it("Guardián del cenote pide los dos juegos del cenote", () => {
    expect(ganados({ "salva-cenote": jugado() })).not.toContain("guardian-cenote");
    expect(ganados({ "salva-cenote": jugado(), "memorama-cenote": jugado() })).toContain("guardian-cenote");
  });

  it("los logros de porcentaje empiezan en 80%", () => {
    expect(ganados({ "trivia-maya": jugado(79) })).not.toContain("aprendiz-maya");
    expect(ganados({ "trivia-maya": jugado(80) })).toContain("aprendiz-maya");
  });

  it("un niño que ganó todo tiene los 6 logros", () => {
    const todo = Object.fromEntries(juegos.map((j) => [j.id, jugado(100)]));
    expect(ganados(todo)).toHaveLength(logros.length);
  });

  it("cada logro tiene datos completos y un id único", () => {
    expect(new Set(logros.map((l) => l.id)).size).toBe(logros.length);
    for (const l of logros) {
      expect(l).toMatchObject({ nombre: expect.any(String), descripcion: expect.any(String), motivo: expect.any(String) });
      expect(l.tema).toMatch(/^tema-/);
    }
  });
});
