import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { juegos } from "../data/juegos";
import { menus } from "../data/menus";
import { categorias, palabras } from "../data/vocabulario";
import { plantas, AVISO_PLANTAS } from "../data/plantas";

describe("juegos con progreso", () => {
  it("tienen ids únicos", () => {
    expect(new Set(juegos.map((j) => j.id)).size).toBe(juegos.length);
  });

  it("coinciden con los ids que permiten las reglas de Firestore", () => {
    // Si se agrega un juego y no se actualiza firestore.rules, su progreso no se podría guardar.
    const reglas = readFileSync(new URL("../../firestore.rules", import.meta.url), "utf8");
    const permitidos = reglas.split("juegos.keys().hasOnly([")[1].split("])")[0].match(/'([a-z-]+)'/g).map((s) => s.slice(1, -1));
    expect([...permitidos].sort()).toEqual(juegos.map((j) => j.id).sort());
  });

  it("cada juego aparece en algún menú con la misma ruta", () => {
    const rutasDeMenus = Object.values(menus).flatMap((m) => m.juegos.map((j) => j.ruta));
    for (const j of juegos) expect(rutasDeMenus).toContain(j.ruta);
  });
});

describe("vocabulario", () => {
  const todas = categorias.flatMap((c) => c.palabras);

  it("cada palabra tiene español y maya", () => {
    for (const p of todas) {
      expect(p.es?.trim()).toBeTruthy();
      expect(p.maya?.trim()).toBeTruthy();
    }
  });

  it("una palabra que aparece en dos categorías tiene la misma traducción", () => {
    // "Agua" está en Naturaleza y en Comida a propósito.
    const traduccion = new Map();
    for (const p of todas) {
      if (traduccion.has(p.es)) expect(p.maya, p.es).toBe(traduccion.get(p.es));
      traduccion.set(p.es, p.maya);
    }
  });

  it("palabras() avisa si se pide una palabra que no existe", () => {
    expect(palabras("Agua")[0].maya).toBe("Ja'");
    expect(() => palabras("Computadora")).toThrow(/no está en src\/data\/vocabulario.js/);
  });
});

describe("plantas medicinales", () => {
  // Decisión del proyecto: contar la planta y su lugar en la tradición, nunca cómo consumirla.
  // Los límites de palabra van con \p{L} porque \b no reconoce letras con acento ("té" frente a "te").
  const CONSUMO =
    /(?<!\p{L})(té|tés|infusión|infusiones|remedio|remedios|dosis|beber|bébela|tomar|tómala|hervir|hierve|cura|curan|sirve para)(?!\p{L})/iu;

  it("el detector reconoce indicaciones de consumo", () => {
    expect("Se toma en té para el dolor de panza").toMatch(CONSUMO);
    expect("Sirve para la tos").toMatch(CONSUMO);
    expect("Si la tocas y luego te da el sol, te pueden salir ronchas.").not.toMatch(CONSUMO);
    expect("Las curanderas la usan en las limpias.").not.toMatch(CONSUMO);
  });

  it("no dicen para qué enfermedad sirven ni cómo prepararlas", () => {
    for (const planta of plantas) {
      for (const [campo, valor] of Object.entries(planta)) {
        if (typeof valor === "string") expect(valor, `${planta.nombre}.${campo}`).not.toMatch(CONSUMO);
      }
    }
  });

  it("no usan emojis de bebida", () => {
    for (const planta of plantas) expect(planta.emoji, planta.nombre).not.toMatch(/[🍵☕🫖🥤]/u);
  });

  it("mantienen el aviso para niños", () => {
    expect(AVISO_PLANTAS).toMatch(/sin permiso/i);
  });
});
