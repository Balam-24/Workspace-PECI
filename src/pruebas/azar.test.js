import { describe, expect, it } from "vitest";
import { barajar } from "../lib/azar";

describe("barajar", () => {
  it("devuelve los mismos elementos sin cambiar el arreglo original", () => {
    const original = [1, 2, 3, 4, 5];
    const copia = barajar(original);
    expect(original).toEqual([1, 2, 3, 4, 5]);
    expect([...copia].sort()).toEqual(original);
  });

  it("reparte los órdenes de forma pareja", () => {
    // Con sort(() => Math.random() - 0.5) algunos órdenes salen mucho más que otros.
    const veces = {};
    const tiradas = 60000;
    for (let i = 0; i < tiradas; i++) {
      const orden = barajar(["a", "b", "c"]).join("");
      veces[orden] = (veces[orden] ?? 0) + 1;
    }
    expect(Object.keys(veces)).toHaveLength(6);
    for (const n of Object.values(veces)) {
      expect(n).toBeGreaterThan(tiradas / 6 * 0.9);
      expect(n).toBeLessThan(tiradas / 6 * 1.1);
    }
  });
});
