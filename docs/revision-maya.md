# Revisión del maya de MayaPlay

Ningún texto en maya de la app ha sido revisado por una persona hablante de maya. Mientras eso no ocurra, la app muestra un aviso en todas las páginas (`src/components/AvisoMaya.jsx`).

## Cómo hacer la revisión

1. Genera la lista actualizada desde la raíz del proyecto:

   ```bash
   python scripts/extraer-maya.py src docs/revision-maya.csv
   ```

2. Abre `docs/revision-maya.csv` en Excel o Google Sheets. Cada fila es un texto en maya con su archivo, su línea y el español al que acompaña. Las filas marcadas como `repetido` ya aparecieron antes: basta con revisarlas una vez.
3. La persona revisora llena `correcto (si/no)`, `correccion` y `comentario`.
4. Con la hoja llena se corrige el código. Cuando todo esté revisado, se quita el aviso.

## Dudas que conviene revisar primero

Son textos que, por lo que se sabe del maya yucateco, parecen tener errores. No están corregidos: los debe confirmar alguien que hable la lengua.

| Texto | Dónde | Duda |
|---|---|---|
| *Ka'aten* = "Bienvenido" | Login, menú de lectura | *Ka'aten* parece significar "otra vez" |
| *Ts'o'ok u páajtal* = "Comenzar" | Login | *Ts'o'ok* indica algo terminado, no que empieza |
| *Nukuch K'aaba'* = "Saberes Ancestrales" | Inicio | Parece decir "nombres grandes" |
| *Corteza ch'iich'*, *Corteza chaak*… | Clasifica la basura | Mezcla español con palabras sin relación: *ch'íich'* es "pájaro", *chaak* es "lluvia" |
| *Lata k'aas*, *K'aas unicel*… | Clasifica la basura | *k'aas* ("malo") se usa como relleno en casi todas las traducciones |
| *Ojoche* (ramón), *Chaak* (chaka), *Jabín* | Mapa de la selva | Los niños deletrean estas palabras letra por letra; parecen ser nombres en español o incorrectos |
| *chik'in* = "naranja" | Plantas (texto anterior) | *Chik'in* parece ser "poniente" |
| *Pronunciación* "K-in", "Ts-o-no-ot" | Menú de lectura | El guion no representa el saltillo (') |

Las palabras básicas (*ja'*, *che'*, *k'in*, *uj*, *pepen*, *kaab*, *aak*, *balam*) parecen correctas, pero también hay que confirmarlas.

## Textos sin traducción al maya

Estos textos se escribieron o cambiaron después de la auditoría. Para no inventar, no se tradujeron:

- Las descripciones de cada planta en `src/data/plantas.js`: `origen`, `comoEs`, `tradicion` y `pista`.
- El aviso de seguridad de las plantas (`AVISO_PLANTAS`).
- Las descripciones de Explora las Plantas e Identifica la Planta en `src/data/menus.js`.
- El dato de la sección "¿Sabías que...?" de Plantas Medicinales en `src/data/menus.js`.
- El aviso general del maya (`src/components/AvisoMaya.jsx`).
- Las descripciones de Salva el Cenote y Construye tu Milpa en `src/data/menus.js`, y las instrucciones de esos dos juegos: antes decían "arrastra" y ahora dicen "toca".

## La voz

El botón 🔊 usa la voz en español del navegador, que no pronuncia el saltillo ni las vocales largas del maya. Lo ideal es grabar a hablantes reales y reproducir esos audios.

## Logros (solo en español por ahora)

Los nombres de los logros de la página de progreso (`src/data/logros.js`) no tienen traducción al maya:
Guardián del cenote, Cuidador de la selva, Milpero, Amigo del planeta, Conocedor de plantas y Aprendiz de maya.
